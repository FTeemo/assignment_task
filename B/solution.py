#!/usr/bin/env python3
"""
B. CargoCraft Fleet
--------------------
Type A: 4 propulsion units
Type B: 6 propulsion units

Given total units n, find min and max possible number of crafts.
If impossible, print -1.

Constraints: n <= 10^18, t <= 1000. O(1) per test case.
"""

import sys


def solve_one(n: int) -> str:
    # n must be even and >= 4 (n=2 is impossible)
    if n % 2 != 0 or n < 4:
        return "-1"

    m = n // 2  # 2a + 3b = m

    # --- Minimum crafts (maximize Type B / 6-unit crafts) ---
    b = m // 3
    while b >= 0 and (m - 3 * b) % 2 != 0:
        b -= 1
    if b < 0:
        return "-1"
    a_min = (m - 3 * b) // 2
    min_crafts = a_min + b

    # --- Maximum crafts (maximize Type A / 4-unit crafts) ---
    a = m // 2
    while a >= 0 and (m - 2 * a) % 3 != 0:
        a -= 1
    if a < 0:
        return "-1"
    b_max = (m - 2 * a) // 3
    max_crafts = a + b_max

    return f"{min_crafts} {max_crafts}"


def solve() -> None:
    data = sys.stdin.buffer.read().decode().strip().split()
    if not data:
        return
    t = int(data[0])
    out_lines = []
    for i in range(1, t + 1):
        n = int(data[i])
        out_lines.append(solve_one(n))
    sys.stdout.write("\n".join(out_lines))


if __name__ == "__main__":
    solve()
