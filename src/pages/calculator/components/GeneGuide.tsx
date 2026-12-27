import { Accordion, Alert, Anchor, Badge, Blockquote, Box, Group, List, SimpleGrid, Stack, Text, Title } from "@mantine/core";

import { EL_TORO, FACTS, GENES, INTENSITY, WHITE_CAUSES } from "../coats";
import { AmstaffIllustration } from "./AmstaffIllustration";
import type { GuideGene } from "../types";

const GUIDE_GENES: GuideGene[] = [...GENES, INTENSITY];

const SOURCES = [
  { label: "Coats and Colors: American Staffordshire Terrier Colors", href: "https://coatsandcolors.com/american-staffordshire-terrier-colors/" },
  { label: "Coats and Colors: Whitehead", href: "https://coatsandcolors.com/whitehead/" },
  { label: "Coats and Colors: Irish spotting", href: "https://coatsandcolors.com/irish-spotting/" },
  { label: "Coats and Colors: S locus, white spotting and piebald", href: "https://coatsandcolors.com/s-locus-white-spotting-piebald/" },
  { label: "PLOS ONE (2014): study of white spotting and the MITF gene in dogs", href: "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0104363" },
  { label: "PLOS ONE (2019): color gene frequencies in dog breeds, with up to 297 AmStaffs", href: "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0223995" },
  { label: "AKC breed standard (PDF)", href: "https://images.akc.org/pdf/breeds/standards/AmericanStaffordshireTerrier.pdf" },
  { label: "FCI breed standard No. 286 (PDF)", href: "https://www.fci.be/Nomenclature/Standards/286g03-en.pdf" },
  { label: "UC Davis Veterinary Genetics Laboratory: Dog coat color", href: "https://vgl.ucdavis.edu/resources/dog-coat-color" },
  { label: "Eurovetgene: A locus", href: "https://www.eurovetgene.com/a-locus-4" },
  { label: "Eurovetgene: B locus", href: "https://www.eurovetgene.com/b-locus-2" },
  { label: "Eurovetgene: D locus", href: "https://www.eurovetgene.com/d-locus-d1" },
  { label: "Eurovetgene: E locus", href: "https://www.eurovetgene.com/e-locus" },
  { label: "Eurovetgene: Eᵐ, melanistic mask", href: "https://www.eurovetgene.com/em-locus" },
  { label: "Eurovetgene: I locus", href: "https://www.eurovetgene.com/i-locus" },
  { label: "Eurovetgene: K locus", href: "https://www.eurovetgene.com/k-locus" },
  { label: "Eurovetgene: S locus", href: "https://www.eurovetgene.com/s-locus" },
];

export function GeneGuide() {
  return (
    <Stack spacing="xl">
      <Text>
        A dog has only two pigments: a dark one (black, blue, liver or lilac) and a red one (from pale tan to deep red). The genes below decide where each of them goes and how it looks.
      </Text>
      <Alert title="Which gene wins?">
        E is checked first, then K, then A. A dog with e/e is red whatever K says, and a dog with Kᴮ is solid whatever A says.
      </Alert>
      <Accordion variant="separated" defaultValue="E">
        {GUIDE_GENES.map(({ locus, title, gene, variants, summary, alleles, inBreed, examples }) => (
          <Accordion.Item key={locus} value={locus}>
            <Accordion.Control><Text fw={500}>{title}</Text></Accordion.Control>
            <Accordion.Panel>
              <Stack spacing="md">
                <Text size="sm">{summary}</Text>
                <Stack spacing={6}>
                  {alleles.map(({ symbol, meaning }) => (
                    <Group key={symbol} spacing="sm" noWrap>
                      <Badge w={56} fz="0.875rem" sx={{ textTransform: "none", flexShrink: 0 }}>{symbol}</Badge>
                      <Text size="sm">{meaning}</Text>
                    </Group>
                  ))}
                </Stack>
                {locus !== "I" && (
                  <Stack spacing={6}>
                    <Text size="sm" fw={500}>Mutations in the {gene} gene and their expression mode</Text>
                    {variants.map(({ symbol, mutation, mode }) => (
                      <Group key={symbol} spacing="sm" noWrap>
                        <Badge variant="outline" w={56} fz="0.875rem" sx={{ textTransform: "none", flexShrink: 0 }}>{symbol}</Badge>
                        <Text size="sm">{mutation} <Text span color="dimmed">{mode}</Text></Text>
                      </Group>
                    ))}
                    <Text size="sm">El Toro Valiente’s result: <Text span fw={700}>{EL_TORO.dna[locus] ?? "not tested"}</Text></Text>
                  </Stack>
                )}
                <SimpleGrid cols={3} breakpoints={[{ maxWidth: "xs", cols: 2 }]}>
                  {examples.map(({ label, coat }) => (
                    <Box key={label}>
                      <AmstaffIllustration coat={coat} label={label} />
                      <Text size="xs" align="center" color="dimmed">{label}</Text>
                    </Box>
                  ))}
                </SimpleGrid>
                <Text size="sm"><Text span fw={500}>In AmStaffs: </Text>{inBreed}</Text>
              </Stack>
            </Accordion.Panel>
          </Accordion.Item>
        ))}
      </Accordion>
      <Title order={2} fz="lg">Irish-type markings (“Boston”)</Title>
      <Box maw={380} w="100%">
        <AmstaffIllustration
          coat={{ pigment: "black", pattern: "brindle", mask: false, white: "some" }}
          label="Brindle AmStaff with Irish-type markings"
        />
      </Box>
      <Text size="sm">
        White on the muzzle, collar, chest, belly and feet, often with a white tail tip. Breeders also say “Boston”, “flashy” or “tuxedo”. The name describes how the dog looks, not a gene. Three different causes can look almost the same, so what two marked parents give depends on the cause.
      </Text>
      <SimpleGrid cols={3} spacing="lg" breakpoints={[{ maxWidth: "sm", cols: 1 }]}>
        {WHITE_CAUSES.map(({ name, litter, test }) => (
          <Box key={name}>
            <Text fw={500}>{name}</Text>
            <Text size="sm">{litter}</Text>
            <Text size="sm" color="dimmed">{test}</Text>
          </Box>
        ))}
      </SimpleGrid>
      <Title order={2} fz="lg">Good to know</Title>
      <SimpleGrid cols={2} spacing="lg" breakpoints={[{ maxWidth: "sm", cols: 1 }]}>
        {FACTS.map(({ title, text }) => (
          <Box key={title}>
            <Text fw={500}>{title}</Text>
            <Text size="sm">{text}</Text>
          </Box>
        ))}
      </SimpleGrid>
      <Blockquote cite="AKC breed standard">
        Any color, solid, parti, or patched is permissible, but all white, more than 80 per cent white, black and tan, and liver not to be encouraged.
      </Blockquote>
      <Box>
        <Title order={2} fz="lg" mb="xs">Sources and further reading</Title>
        <List size="sm" spacing={4} styles={{ item: { whiteSpace: "normal" }, itemWrapper: { display: "inline" } }}>
          {SOURCES.map(({ label, href }) => (
            <List.Item key={href}><Anchor href={href} target="_blank" rel="noreferrer">{label}</Anchor></List.Item>
          ))}
          <List.Item>Roelof Nuberg: The American Staffordshire Terrier, Color and color genetics, version 1.2 (June 2014)</List.Item>
        </List>
        <Text size="xs" color="dimmed" mt="xs">
          The illustrations are simplified. This page is for learning and does not replace a DNA test or advice from a vet.
        </Text>
      </Box>
    </Stack>
  );
}
