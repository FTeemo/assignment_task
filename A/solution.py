#!/usr/bin/env python3
"""
A. Mystic Waves
----------------
Sequence: x, -x, x, -x, ... (n terms, alternating, starting with x).
Total energy = x if n is odd, 0 if n is even.

Constraints: 1 <= x, n <= 10, t <= 100.
"""

import sys


def solve() -> None:
    data = sys.stdin.read().strip().split()
    if not data:
        return
    t = int(data[0])
    out_lines = []
    idx = 1
    for _ in range(t):
        x = int(data[idx])
        n = int(data[idx + 1])
        idx += 2
        # sum of alternating +x, -x for n terms
        if n % 2 == 0:
            out_lines.append("0")
        else:
            out_lines.append(str(x))
    sys.stdout.write("\n".join(out_lines))


if __name__ == "__main__":
    solve()
