import { test } from "node:test";
import assert from "node:assert";
import { pageRecherche } from "./recherche.js";

const fiche = [{ titre: "Fiche A", url: "https://exemple.fr/a" }];

test("document complet", () => {
  const p = pageRecherche("chat", fiche);
  for (const s of ["<!DOCTYPE html>", '<html lang="fr">', 'charset="utf-8"', "<title>"])
    assert.ok(p.includes(s), s);
});

test("requête et liens, dans l'ordre", () => {
  const p = pageRecherche("chat", [...fiche, { titre: "B", url: "/b" }]);
  assert.ok(p.includes("Résultats pour : chat"));
  assert.ok(p.includes('<a href="https://exemple.fr/a">Fiche A</a>'));
  assert.ok(p.indexOf("Fiche A") < p.indexOf(">B<"));
});

test("aucun résultat", () => {
  const p = pageRecherche("chat", []);
  assert.ok(p.includes("Aucun résultat"));
  assert.ok(!p.includes("<ul"));
});

test("liste non vide sans message d'absence", () => {
  assert.ok(!pageRecherche("chat", fiche).includes("Aucun résultat"));
});

test("requête échappée", () => {
  const p = pageRecherche("<script>alert(1)</script>", []);
  assert.ok(!p.includes("<script>"));
  assert.ok(p.includes("&lt;script&gt;"));
});

test("titre échappé", () => {
  const p = pageRecherche("x", [{ titre: "<img src=x onerror=alert(1)>", url: "/a" }]);
  assert.ok(p.includes("&lt;img"));
  assert.ok(!p.includes("<img"));
});

test("url échappée dans href", () => {
  const p = pageRecherche("x", [{ titre: "T", url: 'https://exemple.fr/?a=1&b="2"' }]);
  assert.ok(p.includes('href="https://exemple.fr/?a=1&amp;b=&quot;2&quot;"'));
});

test("urls dangereuses sans lien", () => {
  for (const url of ["javascript:alert(1)", "JaVaScRiPt:alert(1)", "  javascript:alert(1)",
    "java\tscript:alert(1)", "data:text/html,<b>x</b>", "vbscript:x"]) {
    const p = pageRecherche("x", [{ titre: "Titre", url }]);
    assert.ok(!p.includes("<a"), url);
    assert.ok(!p.includes("href"), url);
    assert.ok(p.includes("Titre"), url);
  }
});

test("urls http et relatives actives", () => {
  for (const url of ["http://exemple.fr", "/fiche/1"])
    assert.ok(pageRecherche("x", [{ titre: "T", url }]).includes(`<a href="${url}">T</a>`));
});
