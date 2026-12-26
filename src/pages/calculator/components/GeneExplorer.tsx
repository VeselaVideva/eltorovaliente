import { Badge, Box, Button, Chip, Group, List, Paper, SegmentedControl, Stack, Text, Title } from "@mantine/core";

import { describeLook, EL_TORO_GENOTYPE, explain, GENES, hiddenGenes, pairLabel, randomGenotype, shadeName, shadesOf, standardNote } from "../coats";
import { look, pairs } from "../genetics";
import { AmstaffIllustration } from "./AmstaffIllustration";
import type { Shade } from "../genetics";
import type { GeneExplorerProps } from "../types";

export function GeneExplorer({ genotype, shade, layout, onChange, onShadeChange }: GeneExplorerProps) {
  const x = look(genotype);
  const shades = shadesOf(x.pattern);
  const shown = shades.some(s => s.value === shade) ? shade : "red";
  const name = describeLook({ base: shadeName(x.pigment, x.pattern, shown), mask: x.mask });
  const hidden = hiddenGenes(genotype);
  const note = standardNote(x);

  return (
    <Stack spacing="xl">
      <Group position="apart">
        <Text>Change the genes and watch the dog change. Every dog has two copies of each gene, one from each parent.</Text>
        <Group spacing="xs">
          <Button variant="light" size="xs" onClick={() => { onChange(EL_TORO_GENOTYPE); onShadeChange("red"); }}>El Toro Valiente</Button>
          <Button variant="light" size="xs" onClick={() => onChange(randomGenotype())}>Surprise me</Button>
        </Group>
      </Group>
      <Box sx={theme => ({
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gridTemplateRows: "auto 1fr",
        gridTemplateAreas: '"genes dog" "genes why"',
        gap: theme.spacing.xl,
        // On phones the dog stays at the top while the genes scroll under it
        [theme.fn.smallerThan("sm")]: {
          gridTemplateColumns: "minmax(0, 1fr)",
          gridTemplateRows: "none",
          gridTemplateAreas: '"dog" "genes" "why"',
        },
      })}>
        <Stack spacing="lg" sx={{ gridArea: "genes" }}>
          {GENES.map(({ locus, title, mode }) => (
            <Box key={locus} role="group" aria-label={title}>
              <Text fw={500} size="sm">{title}</Text>
              <Text size="xs" color="dimmed" mb={6}>{mode}</Text>
              <Chip.Group
                value={pairLabel(locus, genotype[locus])}
                onChange={value => {
                  const pair = pairs(locus).find(p => pairLabel(locus, p) === value);
                  if (pair) onChange({ ...genotype, [locus]: pair });
                }}
              >
                <Group spacing={6}>
                  {pairs(locus).map(p => (
                    <Chip key={pairLabel(locus, p)} value={pairLabel(locus, p)} size="xs">{pairLabel(locus, p)}</Chip>
                  ))}
                </Group>
              </Chip.Group>
            </Box>
          ))}
          <Box role="group" aria-label="Shade of the red pigment">
            <Text fw={500} size="sm">Shade of the red pigment</Text>
            <Text size="xs" color="dimmed" mb={6}>Set by many genes together, so no single DNA test shows it</Text>
            <SegmentedControl size="xs" data={shades} value={shown} onChange={value => onShadeChange(value as Shade)} />
          </Box>
        </Stack>
        <Paper withBorder radius="md" p="md" aria-live="polite" sx={theme => ({
          gridArea: "dog",
          [theme.fn.smallerThan("sm")]: { position: "sticky", top: 0, zIndex: 1, padding: theme.spacing.xs },
        })}>
          <Stack spacing="xs">
            <Box w="100%" mx="auto" sx={theme => ({ [theme.fn.smallerThan("sm")]: { maxWidth: 220 } })}>
              <AmstaffIllustration coat={{ ...x, tone: shown, layout }} label={name} />
            </Box>
            <Title order={2} fz="lg" align="center">{name}</Title>
            {note && <Badge fz="0.875rem" color="orange" styles={{ root: { height: "auto" }, inner: { whiteSpace: "normal" } }} mx="auto" sx={{ textTransform: "none" }}>{note}</Badge>}
          </Stack>
        </Paper>
        <Stack spacing="sm" sx={{ gridArea: "why" }}>
          <Text fw={500} size="sm">Why it looks like this</Text>
          <List size="sm" spacing={4} styles={{ item: { whiteSpace: "normal" }, itemWrapper: { display: "inline" } }}>
            {explain(genotype).map(step => <List.Item key={step}>{step}</List.Item>)}
          </List>
          <Text fw={500} size="sm">Hidden genes it can pass on</Text>
          {hidden.length
            ? <Group spacing={6}>{hidden.map(h => <Badge fz="0.875rem" key={h} styles={{ root: { height: "auto" }, inner: { whiteSpace: "normal" } }} variant="outline" sx={{ textTransform: "none" }}>{h}</Badge>)}</Group>
            : <Text size="sm" color="dimmed">None of the genes above are hidden in this dog.</Text>}
        </Stack>
      </Box>
    </Stack>
  );
}
