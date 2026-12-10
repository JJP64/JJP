import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Badge } from "../components/ui/badge";
import { Button, buttonClasses } from "../components/ui/button";
import { Card, CardText, CardTitle } from "../components/ui/card";
import { EmptyState } from "../components/ui/empty-state";
import { ErrorState } from "../components/ui/error-state";
import { Skeleton } from "../components/ui/skeleton";
import { Table } from "../components/ui/table";
import { ThemeToggle } from "../components/theme-toggle";
import ProgressDemo from "./progress-demo";

// Living documentation of the design system (HMX-010). All data below is made up.

export const metadata: Metadata = {
  title: "Design system · HMI Explorer",
};

const colors = [
  { name: "primary", hex: "#0B2545", use: "Navy APEM (provisoire) : actions principales, titres forts", swatch: "bg-primary" },
  { name: "accent", hex: "#0E7490", use: "Couleur d'accent unique : liens, focus, mise en avant", swatch: "bg-accent" },
  { name: "gray-900", hex: "#0F172A", use: "Texte principal", swatch: "bg-gray-900" },
  { name: "gray-600", hex: "#475569", use: "Texte secondaire", swatch: "bg-gray-600" },
  { name: "gray-200", hex: "#E2E8F0", use: "Bordures", swatch: "bg-gray-200" },
  { name: "gray-50", hex: "#F8FAFC", use: "Fond de page", swatch: "bg-gray-50" },
  { name: "success", hex: "#15803D", use: "État positif (badges, messages)", swatch: "bg-success" },
  { name: "warning", hex: "#B45309", use: "Avertissement (badges, messages)", swatch: "bg-warning" },
  { name: "danger", hex: "#B91C1C", use: "Erreur (badges, messages)", swatch: "bg-danger" },
];

const spacing = [
  { token: "1", px: 8, width: "w-1" },
  { token: "2", px: 16, width: "w-2" },
  { token: "3", px: 24, width: "w-3" },
  { token: "4", px: 32, width: "w-4" },
  { token: "6", px: 48, width: "w-6" },
  { token: "8", px: 64, width: "w-8" },
];

function Section({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  return (
    <section className="mt-6">
      <h2 className="text-xl font-semibold text-gray-900">{title}</h2>
      <p className="mt-1 text-sm text-gray-600">{description}</p>
      <div className="mt-3">{children}</div>
    </section>
  );
}

export default function DesignSystemPage() {
  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-2 py-4 sm:px-3 sm:py-6">
      <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">Design system</h1>
      <p className="mt-1 max-w-2xl text-gray-600">
        Les règles visuelles de HMI Explorer : couleurs, police, espacements et composants.
        Le détail des règles est dans <code className="text-sm">docs/design-system.md</code>.
      </p>

      <Section title="Couleurs" description="Palette restreinte : un navy, des gris neutres, une seule couleur d'accent. Les couleurs d'état servent uniquement aux badges et aux messages. Les valeurs indiquées sont celles du mode clair.">
        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {colors.map((color) => (
            <li key={color.name} className="flex items-center gap-2 rounded-xl border border-gray-200 bg-surface p-2">
              <span className={`h-6 w-6 shrink-0 rounded-lg border border-gray-200 ${color.swatch}`} />
              <span>
                <span className="block text-sm font-semibold text-gray-900">
                  {color.name} <span className="font-normal text-gray-500">{color.hex}</span>
                </span>
                <span className="block text-xs text-gray-600">{color.use}</span>
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Mode sombre" description="Chaque couleur a une version sombre : les gris s'inversent, le navy et l'accent s'éclaircissent. Tous les textes respectent le contraste WCAG AA dans les deux modes. Au premier passage, l'application suit le réglage de l'appareil ; ensuite, le choix est retenu dans le navigateur.">
        <Card className="flex flex-wrap items-center gap-2">
          <ThemeToggle showLabel className={buttonClasses("secondary")} />
          <span className="text-sm text-gray-600">Même bouton que dans le menu (icône soleil / lune).</span>
        </Card>
      </Section>

      <Section title="Typographie" description="Une seule police sans-serif : Inter. La hiérarchie se fait par la taille et la graisse, pas par la couleur.">
        <Card className="space-y-2">
          <p className="text-3xl font-bold tracking-tight">Titre de page — 30 px, gras</p>
          <p className="text-xl font-semibold">Titre de section — 20 px, semi-gras</p>
          <p className="text-base font-semibold">Titre de carte — 16 px, semi-gras</p>
          <p className="text-base">Texte courant — 16 px, normal</p>
          <p className="text-sm text-gray-600">Texte secondaire — 14 px, gris</p>
          <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">Libellé — 12 px, majuscules</p>
        </Card>
      </Section>

      <Section title="Espacements" description="Grille de 8 px : une unité d'espacement vaut 8 px (p-1 = 8 px, p-2 = 16 px…). N'utilisez pas de demi-unités.">
        <Card className="space-y-1">
          {spacing.map((step) => (
            <div key={step.token} className="flex items-center gap-2 text-sm">
              <span className="w-10 shrink-0 text-gray-600">
                {step.token} = {step.px} px
              </span>
              <span className={`h-2 rounded bg-accent ${step.width}`} />
            </div>
          ))}
        </Card>
      </Section>

      <Section title="Boutons" description="Un seul bouton principal par écran. Secondaire pour les autres actions, discret pour la navigation.">
        <Card className="flex flex-wrap items-center gap-2">
          <Button>Principal</Button>
          <Button variant="secondary">Secondaire</Button>
          <Button variant="ghost">Discret</Button>
          <Button disabled>Désactivé</Button>
        </Card>
      </Section>

      <Section title="Badges" description="Courts libellés d'état ou de catégorie. Toujours un mot ou deux.">
        <Card className="flex flex-wrap items-center gap-1">
          <Badge>Neutre</Badge>
          <Badge tone="accent">Nouveau</Badge>
          <Badge tone="success">Meilleur</Badge>
          <Badge tone="warning">Équivalent</Badge>
          <Badge tone="danger">Inférieur</Badge>
        </Card>
      </Section>

      <Section title="Cartes" description="Regroupent un contenu lié : un module, un produit, un résultat.">
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <Card>
            <CardTitle>Joystick Exemple J-100</CardTitle>
            <CardText>Fiche produit fictive, pour illustrer la carte.</CardText>
            <div className="mt-2 flex gap-1">
              <Badge tone="accent">Joystick</Badge>
              <Badge>IP67</Badge>
            </div>
          </Card>
          <Card>
            <CardTitle>Concurrent A</CardTitle>
            <CardText>3 nouvelles actualités cette semaine.</CardText>
            <Button variant="secondary" className="mt-2">
              Voir le résumé
            </Button>
          </Card>
        </div>
      </Section>

      <Section title="Tableaux" description="Pour comparer des valeurs. Sur petit écran, le tableau défile horizontalement.">
        <Table
          caption="Exemple de comparatif fictif"
          headers={["Caractéristique", "Produit APEM", "Concurrent A", "Écart"]}
          rows={[
            ["Indice de protection", "IP67", "IP65", <Badge key="a" tone="success">Meilleur</Badge>],
            ["Durée de vie", "5 M cycles", "5 M cycles", <Badge key="b" tone="warning">Équivalent</Badge>],
            ["Température de service", "-40 / +85 °C", "-40 / +105 °C", <Badge key="c" tone="danger">Inférieur</Badge>],
            ["Protocole", "CAN J1939", "Non spécifié", <Badge key="d">Non spécifié</Badge>],
          ]}
        />
      </Section>

      <Section title="Chargement" description="Pendant un chargement, des squelettes gris reprennent la forme du contenu attendu, au lieu d'une page blanche.">
        <Card role="status" className="space-y-2">
          <span className="sr-only">Chargement…</span>
          <Skeleton className="h-3 w-20" />
          <div className="space-y-1">
            <Skeleton className="h-1 w-12" />
            <Skeleton className="h-2 w-full" />
          </div>
          <div className="space-y-1">
            <Skeleton className="h-1 w-12" />
            <Skeleton className="h-2 w-3/4" />
          </div>
        </Card>
      </Section>

      <Section title="États vides" description="Quand une liste est vide, on explique pourquoi et on propose la prochaine action.">
        <Card>
          <EmptyState
            title="Aucun scan pour l'instant"
            description="Photographiez une HMI pour l'identifier."
            action={<Button variant="secondary">Tester la caméra</Button>}
          />
        </Card>
      </Section>

      <Section title="Erreurs" description="Un message en français simple, sans détail technique, avec toujours une action pour s'en sortir.">
        <ErrorState
          title="Le comparatif n'a pas pu être chargé"
          description="La connexion a peut-être été interrompue. Réessayez dans un instant."
          actions={
            <>
              <Button>Réessayer</Button>
              <Button variant="secondary">Retour au tableau de bord</Button>
            </>
          }
        />
      </Section>

      <Section title="Progression" description="Pour les traitements longs (extraction de datasheet PDF, analyse de photo) : une barre et des étapes nommées. Démonstration simulée, rien n'est envoyé.">
        <ProgressDemo />
      </Section>
    </main>
  );
}
