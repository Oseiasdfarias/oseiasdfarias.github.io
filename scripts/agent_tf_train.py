"""Treina o transformer minúsculo do hero e gera components/agentTf.ts.

Um transformer de verdade (só decodificador, atenção causal), só que pequeno:
  token + posição → fluxo residual de d=16
  2 blocos: atenção (2 cabeças de 8) → soma no fluxo → MLP (16 → 32 → 16, ReLU) → soma
  desembedding → softmax sobre o vocabulário inteiro = probabilidade do próximo token.
Sem LayerNorm, para o código ficar curto; o treino é estável neste tamanho.

O corpus são conversas de atendimento no formato de um agente: a pergunta, a chamada de
ferramenta que o modelo escreve (<call> nome argumento </call>), o resultado que o código
devolve (<result> ... </result>) e a resposta. A perda só conta nos tokens que o modelo
escreve. Cada conversa tem um número de pedido diferente (A-1042, A-2077, ...): para
escrever a chamada, o modelo PRECISA olhar para trás e copiar o número da pergunta, e é
isso que a atenção aprende. Variantes repetidas criam dúvidas reais (ferramenta e verbo).

Uso: python3 scripts/agent_tf_train.py   (só numpy). --check confere os gradientes.
"""
from pathlib import Path
import json, sys
import numpy as np

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "components" / "agentTf.ts"
D, H, DH, F, NLAY = 16, 2, 8, 32, 2
IDS = ["A-1042", "A-2077", "A-3310", "A-4185", "A-5203", "A-6618"]
SHOW_ID = "A-1042"

LANGS = {
    "pt": dict(stop="<fim>",
        broken=lambda i: [i, "chegou", "quebrado", "."], where=lambda i: ["onde", "está", i, "?"],
        policy=["qual", "a", "política", "de", "troca", "?"],
        res_order=["entregue", "avariado"], res_transit=["em", "trânsito"], res_policy=["troca", "em", "30", "dias"],
        arg_damage="avaria", arg_policy="troca",
        ans_replace=["Vou", "trocar", "seu", "pedido", "."], ans_refund=["Vou", "reembolsar", "seu", "pedido", "."],
        ans_transit=["Chega", "amanhã", "."], ans_policy=["Você", "tem", "30", "dias", "."]),
    "en": dict(stop="<end>",
        broken=lambda i: [i, "arrived", "broken", "."], where=lambda i: ["where", "is", i, "?"],
        policy=["what", "is", "the", "return", "policy", "?"],
        res_order=["delivered", "damaged"], res_transit=["in", "transit"], res_policy=["replace", "within", "30", "days"],
        arg_damage="damage", arg_policy="returns",
        ans_replace=["I'll", "replace", "your", "order", "."], ans_refund=["I'll", "refund", "your", "order", "."],
        ans_transit=["Arrives", "tomorrow", "."], ans_policy=["You", "have", "30", "days", "."]),
}


def dialogs(c):
    out = []                                                    # (pergunta, chamada, resultado, resposta, repetições)
    for i in IDS:
        out += [(c["broken"](i), ["get_order", i], c["res_order"], c["ans_replace"], 4),
                (c["broken"](i), ["get_order", i], c["res_order"], c["ans_refund"], 2),
                (c["broken"](i), ["search_policy", c["arg_damage"]], c["res_policy"], c["ans_replace"], 2),
                (c["where"](i), ["get_order", i], c["res_transit"], c["ans_transit"], 2)]
    out += [(c["policy"], ["search_policy", c["arg_policy"]], c["res_policy"], c["ans_policy"], 6)]
    return out


def build(lang):
    c = LANGS[lang]
    seqs = []
    for q, call, res, ans, rep in dialogs(c):
        toks = q + ["<call>"] + call + ["</call>", "<result>"] + res + ["</result>"] + ans + [c["stop"]]
        gen = [False] * len(q) + [True] * (len(call) + 2) + [False] * (len(res) + 2) + [True] * (len(ans) + 1)
        seqs += [(toks, gen)] * rep
    vocab = sorted({t for s, _ in seqs for t in s})
    ix = {t: k for k, t in enumerate(vocab)}
    T = max(len(s) for s, _ in seqs)
    X = np.zeros((len(seqs), T), int); Y = np.zeros((len(seqs), T), int); M = np.zeros((len(seqs), T))
    for b, (toks, gen) in enumerate(seqs):
        for t in range(len(toks) - 1):
            X[b, t] = ix[toks[t]]; Y[b, t] = ix[toks[t + 1]]; M[b, t] = gen[t + 1]
        X[b, len(toks) - 1] = ix[toks[-1]]
    return vocab, X, Y, M, T


def init(V, T, seed):
    rs = np.random.default_rng(seed)
    n = lambda *s, sc=0.3: rs.normal(0, sc, s)
    P = {"E": n(V, D, sc=0.5), "Pos": n(T, D, sc=0.3), "Wu": n(D, V), "bu": np.zeros(V)}
    for l in range(NLAY):
        P.update({f"Wq{l}": n(D, D), f"Wk{l}": n(D, D), f"Wv{l}": n(D, D), f"Wo{l}": n(D, D, sc=0.2),
                  f"W1{l}": n(D, F), f"b1{l}": np.zeros(F), f"W2{l}": n(F, D, sc=0.2), f"b2{l}": np.zeros(D)})
    return P


def softmax(z, ax=-1):
    z = z - z.max(ax, keepdims=True); e = np.exp(z); return e / e.sum(ax, keepdims=True)


def forward(P, X):
    B, T = X.shape
    x = P["E"][X] + P["Pos"][:T]
    mask = np.triu(np.full((T, T), -1e9), 1)
    cache = []
    for l in range(NLAY):
        x0 = x
        sp = lambda W: (x0 @ W).reshape(B, T, H, DH).transpose(0, 2, 1, 3)
        Q, K, Vv = sp(P[f"Wq{l}"]), sp(P[f"Wk{l}"]), sp(P[f"Wv{l}"])
        A = softmax(Q @ K.transpose(0, 1, 3, 2) / np.sqrt(DH) + mask)
        O = (A @ Vv).transpose(0, 2, 1, 3).reshape(B, T, D)
        x1 = x0 + O @ P[f"Wo{l}"]
        Z = x1 @ P[f"W1{l}"] + P[f"b1{l}"]; Mh = np.maximum(Z, 0)
        x = x1 + Mh @ P[f"W2{l}"] + P[f"b2{l}"]
        cache.append((x0, Q, K, Vv, A, O, x1, Z, Mh))
    logits = x @ P["Wu"] + P["bu"]
    return x, logits, cache


def loss_grad(P, X, Y, M, smooth=0.04, wd=1e-4):
    B, T = X.shape
    V = P["Wu"].shape[1]
    x, logits, cache = forward(P, X)
    p = softmax(logits)
    tgt = np.full((B, T, V), smooth / V); np.put_along_axis(tgt, Y[..., None], 1 - smooth + smooth / V, -1)
    n = M.sum()
    loss = -(tgt * np.log(p + 1e-12)).sum(-1)
    loss = (loss * M).sum() / n
    g = {k: np.zeros_like(v) for k, v in P.items()}
    dlog = (p - tgt) * M[..., None] / n
    g["Wu"] = x.reshape(-1, D).T @ dlog.reshape(-1, V); g["bu"] = dlog.sum((0, 1))
    dx = dlog @ P["Wu"].T
    for l in reversed(range(NLAY)):
        x0, Q, K, Vv, A, O, x1, Z, Mh = cache[l]
        g[f"W2{l}"] = Mh.reshape(-1, F).T @ dx.reshape(-1, D); g[f"b2{l}"] = dx.sum((0, 1))
        dZ = (dx @ P[f"W2{l}"].T) * (Z > 0)
        g[f"W1{l}"] = x1.reshape(-1, D).T @ dZ.reshape(-1, F); g[f"b1{l}"] = dZ.sum((0, 1))
        dx1 = dx + dZ @ P[f"W1{l}"].T
        g[f"Wo{l}"] = O.reshape(-1, D).T @ dx1.reshape(-1, D)
        dO = (dx1 @ P[f"Wo{l}"].T).reshape(B, T, H, DH).transpose(0, 2, 1, 3)
        dA = dO @ Vv.transpose(0, 1, 3, 2); dV = A.transpose(0, 1, 3, 2) @ dO
        dS = A * (dA - (dA * A).sum(-1, keepdims=True)) / np.sqrt(DH)
        dQ = dS @ K; dK = dS.transpose(0, 1, 3, 2) @ Q
        mg = lambda d: d.transpose(0, 2, 1, 3).reshape(B, T, D)
        dQ, dK, dV = mg(dQ), mg(dK), mg(dV)
        xf = x0.reshape(-1, D)
        g[f"Wq{l}"] = xf.T @ dQ.reshape(-1, D); g[f"Wk{l}"] = xf.T @ dK.reshape(-1, D); g[f"Wv{l}"] = xf.T @ dV.reshape(-1, D)
        dx = dx1 + dQ @ P[f"Wq{l}"].T + dK @ P[f"Wk{l}"].T + dV @ P[f"Wv{l}"].T
    np.add.at(g["E"], X, dx); g["Pos"][:T] = dx.sum(0)
    for k in P:
        if k[0] in "WE":
            loss += 0.5 * wd * (P[k] ** 2).sum(); g[k] += wd * P[k]
    return loss, g


def check():
    vocab, X, Y, M, T = build("pt")
    P = init(len(vocab), T, 0)
    Xs, Ys, Ms = X[:3], Y[:3], M[:3]
    _, g = loss_grad(P, Xs, Ys, Ms)
    rs = np.random.default_rng(1)
    worst = 0
    for k in P:
        for _ in range(4):
            idx = tuple(rs.integers(0, s) for s in P[k].shape)
            old = P[k][idx]; P[k][idx] = old + 1e-5; lp, _ = loss_grad(P, Xs, Ys, Ms)
            P[k][idx] = old - 1e-5; lm, _ = loss_grad(P, Xs, Ys, Ms); P[k][idx] = old
            num = (lp - lm) / 2e-5
            if abs(num) + abs(g[k][idx]) > 1e-8:
                worst = max(worst, abs(num - g[k][idx]) / (abs(num) + abs(g[k][idx])))
    print("maior erro relativo do gradiente:", worst)


def train(lang, seed=0, steps=5000, lr=0.01):
    vocab, X, Y, M, T = build(lang)
    P = init(len(vocab), T, seed)
    m = {k: np.zeros_like(v) for k, v in P.items()}; s = {k: np.zeros_like(v) for k, v in P.items()}
    for it in range(1, steps + 1):
        loss, g = loss_grad(P, X, Y, M)
        a = lr * min(1, it / 200) * (0.5 + 0.5 * np.cos(np.pi * it / steps))
        for k in P:
            m[k] = 0.9 * m[k] + 0.1 * g[k]; s[k] = 0.999 * s[k] + 0.001 * g[k] ** 2
            P[k] -= a * (m[k] / (1 - 0.9 ** it)) / (np.sqrt(s[k] / (1 - 0.999 ** it)) + 1e-8)
        if it % 1000 == 0:
            print(f"  {lang} passo {it} perda {loss:.3f}")
    pred = forward(P, X)[1].argmax(-1)
    acc = ((pred == Y) * M).sum() / M.sum()
    return vocab, P, T, acc


def greedy(lang, vocab, P, T):
    """Roda o agente como o site roda: gera até </call>, o código devolve o resultado, continua."""
    c = LANGS[lang]
    ix = {t: k for k, t in enumerate(vocab)}
    tools = {f"get_order {SHOW_ID}": c["res_order"], f"search_policy {c['arg_damage']}": c["res_policy"]}
    ctx, steps = c["broken"](SHOW_ID), []
    while len(steps) < 16 and len(ctx) < T:
        _, logits, _ = forward(P, np.array([[ix[t] for t in ctx]]))
        p = softmax(logits[0, -1])
        w = vocab[int(p.argmax())]
        steps.append(f"{w}:{p.max():.2f}")
        ctx.append(w)
        if w == "</call>":
            k = len(ctx) - ctx[::-1].index("<call>")
            ctx += ["<result>"] + tools.get(" ".join(ctx[k:-1]), ["erro"]) + ["</result>"]
        if w == c["stop"]:
            break
    return ctx, steps, tools


if "--check" in sys.argv:
    check(); sys.exit()

r3 = lambda a: np.round(a, 3).tolist()
data = {}
for lang in LANGS:
    vocab, P, T, acc = train(lang)
    ctx, steps, tools = greedy(lang, vocab, P, T)
    print(lang, f"acerto nos tokens gerados {acc:.2f} |", " ".join(ctx))
    print("   ", " ".join(steps))
    c = LANGS[lang]
    data[lang] = {"vocab": vocab, "stop": c["stop"], "prompt": c["broken"](SHOW_ID), "tools": tools,
                  **{k: r3(v) for k, v in P.items()}}

OUT.write_text(
    "// Gerado por scripts/agent_tf_train.py: não edite à mão.\n"
    f"// Transformer minúsculo: d={D}, {NLAY} blocos, {H} cabeças de {DH}, MLP {F}, atenção causal.\n"
    f"export const AGENT_TF = {json.dumps({'d': D, 'heads': H, 'dh': DH, 'ff': F, 'layers': NLAY, 'tf': data}, ensure_ascii=False)} as const;\n"
)
print("ok", OUT)
