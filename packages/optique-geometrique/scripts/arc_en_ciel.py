"""Arc-en-ciel de Monte-Carlo, d'après la simulation de Jimmy Roussel."""
from js import window
from pyodide.ffi import to_js
from pyodide_js import loadPackage

await loadPackage("numpy")
import numpy as np

canvas = window.frameElement.closest("figure").querySelector("canvas")
largeur, hauteur = canvas.width, canvas.height
contexte = canvas.getContext("2d")
image = contexte.createImageData(largeur, hauteur)
energie = np.zeros((hauteur * largeur, 3))
hasard = np.random.default_rng()
total = 0


def lancer(n=10000):
    """Ajouter n rayons au ciel et renvoyer le nombre cumulé de tirages."""
    global total
    if not isinstance(n, int) or n < 1:
        raise ValueError("Le nombre de rayons doit être un entier positif.")
    for debut in range(0, n, 10000):
        taille = min(10000, n - debut)
        longueur = hasard.uniform(380, 780, taille)  # nanomètres
        indice = 1.32 + 10000 / longueur**2
        impact = np.sqrt(hasard.random(taille))  # uniforme en aire
        azimut = hasard.uniform(0, 2 * np.pi, taille)
        i = np.arcsin(impact)
        r = np.arcsin(impact / indice)

        # Réflexion de Fresnel pour les deux polarisations.
        a, b = np.cos(i), np.cos(r)
        rs = ((a - indice * b) / (a + indice * b))**2
        rp = ((indice * a - b) / (indice * a + b))**2

        # Correspondance visuelle approximative entre longueur d'onde et RVB.
        nm = [380, 440, 490, 510, 580, 645, 700, 780]
        couleurs = np.column_stack([
            np.interp(longueur, nm, canal) for canal in (
                [.3, 0, 0, 0, 1, 1, 1, .3],
                [0, 0, 1, 1, 1, 0, 0, 0],
                [.3, 1, 1, 0, 0, 0, 0, 0],
            )
        ])
        for ordre, angle in [(1, 4*r - 2*i), (2, np.pi + 2*i - 6*r)]:
            intensite = ((1-rs)**2 * rs**ordre + (1-rp)**2 * rp**ordre) / 2
            x = np.floor(largeur/2 + hauteur * angle * np.cos(azimut)).astype(int)
            y = np.floor(hauteur * (1 - abs(angle * np.sin(azimut)))).astype(int)
            visible = (0 <= x) & (x < largeur) & (0 <= y) & (y < hauteur)
            np.add.at(energie, y[visible]*largeur + x[visible],
                      couleurs[visible] * intensite[visible, None])
    total += n
    pixels = np.full((hauteur * largeur, 4), 255, dtype=np.uint8)
    pixels[:, :3] = 255 * np.clip(energie * (largeur * hauteur / total) * 3, 0, 1)**0.65
    image.data.set(to_js(pixels.ravel()))
    contexte.putImageData(image, 0, 0)
    return total


lancer(100000)
