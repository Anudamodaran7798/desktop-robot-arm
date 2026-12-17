"""Planar kinematics of the portfolio illustration, in drawing units."""
from math import cos, sin, radians, isfinite


def forward(angles_deg, lengths=(219.0, 342.0, 98.0), base=(0.0, 105.0)):
    """Return all joint positions. Input angles are relative to each parent."""
    if len(lengths) != len(angles_deg) or not lengths:
        raise ValueError("Provide one angle per link")
    x, z = base
    theta = 0.0
    points = [(x, z)]
    for length, degrees in zip(lengths, angles_deg):
        if not (isfinite(length) and length > 0 and isfinite(degrees)):
            raise ValueError("Use finite angles and positive, finite lengths")
        theta += radians(degrees)
        x += length * cos(theta)
        z += length * sin(theta)
        points.append((x, z))
    return points


def pose_at(phase_deg):
    """Convert the drawing's absolute inclinations to relative joint angles."""
    t = radians(phase_deg)
    a = 115 + 4 * sin(t)
    b = 4 + 5 * sin(t + 0.42)
    c = -54 + 7 * sin(t - 0.65)
    return forward([a, b - a, c - b])


if __name__ == "__main__":
    print("Phase (deg)     Tool x     Tool z")
    for phase in range(0, 361, 30):
        x, z = pose_at(phase)[-1]
        print(f"{phase:11d} {x:10.1f} {z:10.1f}")
