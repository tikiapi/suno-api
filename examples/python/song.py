"""Song from an idea: one line in, two songs with vocals out."""

from tikiapi import make

make(
    "song",
    model="suno-v6",
    prompt="A cheerful song about a tiny beach bar at the end of the world, everybody knows everybody, sunset every evening",
)
