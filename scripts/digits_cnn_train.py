"""Treina a CNN pequena do hero e gera components/digitsCnn.ts.

Rede (dígitos 8x8 do scikit-learn), toda em numpy:
  entrada 8x8 → conv 3x3, 4 filtros (ReLU) → 8x8x4 → max-pool 2 → 4x4x4
              → conv 3x3, 8 filtros (ReLU) → 4x4x8 → max-pool 2 → 2x2x8
              → flatten 32 → densa 20 → densa 14 (sigmoide) → 10 saídas (softmax)
Mesma divisão de treino e teste da rede anterior (25% de teste, random_state=0).

Também escolhe as amostras do hero: acertos com graus variados de certeza e alguns
erros de verdade, cada uma com a ordem em que a "caneta" passa pelos pixels.

Uso: uv run --with scikit-learn python scripts/digits_cnn_train.py   (--check confere os gradientes)
"""
from pathlib import Path
import json, sys
import numpy as np
from sklearn.datasets import load_digits
from sklearn.model_selection import train_test_split

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "components" / "digitsCnn.ts"
C1, C2, HID, HID2 = 4, 8, 20, 14


def patches(S):
    """Índices para o im2col de uma conv 3x3 com padding 1 numa grade SxS."""
    P = S + 2
    idx = np.array([[(r + dr) * P + (c + dc) for dr in range(3) for dc in range(3)] for r in range(S) for c in range(S)])
    return idx                                              # (S*S, 9) sobre a grade com borda


IDX8, IDX4 = patches(8), patches(4)


def conv(x, W, b, idx, S):
    """x (N, S*S, Cin) → (N, S*S, Cout); W (9*Cin, Cout)."""
    N, _, Cin = x.shape
    xp = np.zeros((N, S + 2, S + 2, Cin)); xp[:, 1:-1, 1:-1] = x.reshape(N, S, S, Cin)
    cols = xp.reshape(N, -1, Cin)[:, idx]                   # (N, S*S, 9, Cin)
    cols = cols.reshape(N, S * S, 9 * Cin)
    return cols @ W + b, cols


def conv_back(d, cols, W, idx, S, Cin):
    N = d.shape[0]
    dW = cols.reshape(-1, cols.shape[-1]).T @ d.reshape(-1, d.shape[-1]); db = d.sum((0, 1))
    dcols = (d @ W.T).reshape(N, S * S, 9, Cin)
    dxp = np.zeros((N, (S + 2) ** 2, Cin))
    for k in range(9):
        np.add.at(dxp, (slice(None), idx[:, k]), dcols[:, :, k])
    dx = dxp.reshape(N, S + 2, S + 2, Cin)[:, 1:-1, 1:-1].reshape(N, S * S, Cin)
    return dx, dW, db


def pool(x, S):
    """max-pool 2x2: (N, S*S, C) → (N, (S/2)^2, C) e a máscara do máximo."""
    N, _, C = x.shape
    h = S // 2
    g = x.reshape(N, h, 2, h, 2, C).transpose(0, 1, 3, 2, 4, 5).reshape(N, h * h, 4, C)
    m = g.max(2)
    mask = (g == m[:, :, None]) & (np.cumsum(g == m[:, :, None], 2) == 1)
    return m, mask


def pool_back(d, mask, S):
    N, _, C = d.shape
    h = S // 2
    g = mask * d[:, :, None]
    return g.reshape(N, h, h, 2, 2, C).transpose(0, 1, 3, 2, 4, 5).reshape(N, S * S, C)


sig = lambda z: 1 / (1 + np.exp(-z))


def softmax(z):
    z = z - z.max(1, keepdims=True); e = np.exp(z); return e / e.sum(1, keepdims=True)


def forward(P, X):
    N = len(X)
    x = X.reshape(N, 64, 1)
    z1, c1 = conv(x, P["K1"], P["k1"], IDX8, 8); a1 = np.maximum(z1, 0)
    p1, m1 = pool(a1, 8)
    z2, c2 = conv(p1, P["K2"], P["k2"], IDX4, 4); a2 = np.maximum(z2, 0)
    p2, m2 = pool(a2, 4)
    f = p2.reshape(N, -1)                                   # flatten: posição (4) × canal (8)
    h = sig(f @ P["W1"] + P["b1"])
    h2 = sig(h @ P["W2"] + P["b2"])
    p = softmax(h2 @ P["W3"] + P["b3"])
    return dict(z1=z1, c1=c1, a1=a1, p1=p1, m1=m1, z2=z2, c2=c2, a2=a2, p2=p2, m2=m2, f=f, h=h, h2=h2, p=p)


def loss_grad(P, X, y, wd):
    N = len(X)
    F = forward(P, X)
    loss = -np.log(F["p"][np.arange(N), y] + 1e-12).mean() + 0.5 * wd * sum((P[k] ** 2).sum() for k in P if k[0] in "KW")
    g = {}
    dz = F["p"].copy(); dz[np.arange(N), y] -= 1; dz /= N
    g["W3"] = F["h2"].T @ dz; g["b3"] = dz.sum(0)
    dh2 = dz @ P["W3"].T * F["h2"] * (1 - F["h2"])
    g["W2"] = F["h"].T @ dh2; g["b2"] = dh2.sum(0)
    dh = dh2 @ P["W2"].T * F["h"] * (1 - F["h"])
    g["W1"] = F["f"].T @ dh; g["b1"] = dh.sum(0)
    dp2 = (dh @ P["W1"].T).reshape(F["p2"].shape)
    da2 = pool_back(dp2, F["m2"], 4) * (F["z2"] > 0)
    dp1, g["K2"], g["k2"] = conv_back(da2, F["c2"], P["K2"], IDX4, 4, C1)
    da1 = pool_back(dp1, F["m1"], 8) * (F["z1"] > 0)
    _, g["K1"], g["k1"] = conv_back(da1, F["c1"], P["K1"], IDX8, 8, 1)
    for k in P:
        if k[0] in "KW": g[k] += wd * P[k]
    return loss, g


def init(seed=0):
    rs = np.random.default_rng(seed)
    return {"K1": rs.normal(0, 0.5, (9, C1)), "k1": np.zeros(C1), "K2": rs.normal(0, 0.25, (9 * C1, C2)), "k2": np.zeros(C2),
            "W1": rs.normal(0, 0.3, (4 * C2, HID)), "b1": np.zeros(HID), "W2": rs.normal(0, 0.4, (HID, HID2)), "b2": np.zeros(HID2),
            "W3": rs.normal(0, 0.5, (HID2, 10)), "b3": np.zeros(10)}


X, y = load_digits(return_X_y=True)
X = X / 16.0
Xtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.25, random_state=0, stratify=y)

if "--check" in sys.argv:
    # vieses fora de zero: no fundo branco o pixel vale 0 e o ReLU ficaria exatamente na quina
    P = init(); P["k1"] += 0.05; P["k2"] += 0.05; xs, ys = Xtr[:4], ytr[:4]
    _, g = loss_grad(P, xs, ys, 1e-3)
    rs = np.random.default_rng(1); worst = 0
    for k in P:
        for _ in range(5):
            i = tuple(rs.integers(0, s) for s in P[k].shape)
            o = P[k][i]; P[k][i] = o + 1e-5; lp, _ = loss_grad(P, xs, ys, 1e-3); P[k][i] = o - 1e-5; lm, _ = loss_grad(P, xs, ys, 1e-3); P[k][i] = o
            num = (lp - lm) / 2e-5
            if abs(num) + abs(g[k][i]) > 1e-9: worst = max(worst, abs(num - g[k][i]) / (abs(num) + abs(g[k][i])))
    print("maior erro relativo do gradiente:", worst); sys.exit()

# treino: Adam em mini-lotes; a regularização L2 deixa as probabilidades menos confiantes demais
P = init(); m = {k: np.zeros_like(v) for k, v in P.items()}; s = {k: np.zeros_like(v) for k, v in P.items()}
rs = np.random.default_rng(0); it = 0
for ep in range(60):
    order = rs.permutation(len(Xtr))
    for b0 in range(0, len(order), 64):
        bi = order[b0:b0 + 64]; it += 1
        _, g = loss_grad(P, Xtr[bi], ytr[bi], 2e-3)
        lr = 0.01 * (0.5 + 0.5 * np.cos(np.pi * ep / 60))
        for k in P:
            m[k] = 0.9 * m[k] + 0.1 * g[k]; s[k] = 0.999 * s[k] + 0.001 * g[k] ** 2
            P[k] -= lr * (m[k] / (1 - 0.9 ** it)) / (np.sqrt(s[k] / (1 - 0.999 ** it)) + 1e-8)
    if ep % 10 == 9:
        print(f"época {ep + 1}: treino {(forward(P, Xtr)['p'].argmax(1) == ytr).mean():.3f} · teste {(forward(P, Xte)['p'].argmax(1) == yte).mean():.3f}")

proba = forward(P, Xte)["p"]; pred = proba.argmax(1)
acc = float((pred == yte).mean())
print(f"acerto no teste: {acc:.4f} ({(pred != yte).sum()} erros em {len(yte)})")


def pen_path(px):
    """Ordem em que a caneta passa: começa no pixel aceso mais alto e vai sempre ao vizinho mais próximo."""
    on = [i for i in range(64) if px[i] >= 4]
    rc = {i: (i // 8, i % 8) for i in on}
    cur = min(on, key=lambda i: (rc[i][0], rc[i][1]))
    path, left = [cur], set(on) - {cur}
    while left:
        r, c = rc[cur]
        cur = min(left, key=lambda i: (rc[i][0] - r) ** 2 + (rc[i][1] - c) ** 2 + 0.01 * rc[i][0])
        path.append(cur); left.discard(cur)
    return path


# amostras: 3 acertos por dígito (certeza alta, média e dividida) + os erros mais claros
samples = []
for d in range(10):
    ok = np.where((yte == d) & (pred == d))[0]
    conf = proba[ok, d]
    for target in (0.95, 0.75, 0.55):
        k = ok[np.argmin(np.abs(conf - target))]
        if all(sm["i"] != int(k) for sm in samples):
            samples.append({"i": int(k)})
wrong = np.where(pred != yte)[0]
wrong = wrong[np.argsort(-proba[wrong, pred[wrong]])][:6]
samples += [{"i": int(k)} for k in wrong]
for sm in samples:
    k = sm.pop("i")
    px = [int(round(v * 16)) for v in Xte[k]]
    sm.update({"label": int(yte[k]), "pred": int(pred[k]), "px": px, "path": pen_path(px)})
print(f"{len(samples)} amostras ({len(wrong)} erros)")

r3 = lambda a: np.round(a, 3).tolist()
data = {"acc": round(acc, 4), "c1": C1, "c2": C2, "hid": HID, "hid2": HID2, **{k: r3(v) for k, v in P.items()}, "samples": samples}
OUT.write_text(
    "// Gerado por scripts/digits_cnn_train.py: não edite à mão.\n"
    f"// CNN: 8x8 → conv 3x3 ×{C1} → pool → conv 3x3 ×{C2} → pool → flatten {4 * C2} → {HID} → {HID2} → 10. Acerto no teste: {acc:.1%}.\n"
    f"export const DIGITS_CNN = {json.dumps(data)} as const;\n"
)
print("ok", OUT)
