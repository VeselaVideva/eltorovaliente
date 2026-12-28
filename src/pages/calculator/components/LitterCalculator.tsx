import { useDeferredValue, useMemo, useRef, useState } from "react";

import {
  Accordion,
  Alert,
  Box,
  Button,
  Group,
  List,
  Paper,
  Progress,
  SimpleGrid,
  Stack,
  Switch,
  Text,
  Title,
  UnstyledButton,
} from "@mantine/core";
import { useIntersection } from "@mantine/hooks";
import { IconDownload } from "@tabler/icons-react";

import { describeLook, EL_TORO, hasShade, standardNote } from "../coats";
import { cross, emptyParent, lookOfColor } from "../genetics";
import { downloadLitterPdf } from "../litterPdf";
import { litterPdfTexts, pct } from "../parents";
import { AmstaffIllustration } from "./AmstaffIllustration";
import { ParentForm } from "./ParentForm";
import { StandardWarning } from "./StandardWarning";
import { TestAdvice } from "./TestAdvice";
import type { Parent } from "../genetics";
import type { Coat, LitterCalculatorProps } from "../types";

const EXAMPLE_SIRE: Parent = { color: "Black", mask: "", white: "some", dna: { D: "D/d" } };
const EXAMPLE_DAM: Parent = { color: "Brindle", shade: "medium", mask: "yes", white: "little", dna: { D: "D/d" } };

const MIN_SHOWN = 0.01; // colors less likely than this are not listed

const ESTIMATE_NOTE = "These percentages are estimates. Genes that are not fully known are filled in with how common they are in AmStaffs, based on a 2019 study and, for recessive red, black, brindle, tan points, liver and blue, on experience with show dogs.";
const SHADE_NOTE = "These genes do not show how red a puppy will be, so each red, fawn or brindle puppy can be either red or fawn. They also do not show how dark a brindle will be.";
const WHITE_NOTE = "White is not predicted here. In AmStaffs it usually comes from “whitehead”, which has no DNA test. Enter the S result of both parents to see the part that comes from the piebald gene.";
const DARK_FROM_RED = {
  title: "Black or brindle puppies from two red or fawn parents?",
  text: "This is possible only when one parent, not both, is recessive red (e/e), which is rare. Such a dog can hide a black or brindle gene. If both parents are e/e, all puppies are red or fawn. To rule out black and brindle, both parents need an E result without e/e, or both need the K result kʸ/kʸ.",
};
const BOTH_MARKED = {
  title: "Both parents have Irish-type (“Boston”) markings",
  text: "Most puppies will probably have white too. Some can have a completely white head, be piebald or be mostly white.",
};
const RARE_NOTE = "Colors with a chance under 1% are not shown.";

export function LitterCalculator({ onExplore }: LitterCalculatorProps) {
  const [sire, setSire] = useState(emptyParent);
  const [dam, setDam] = useState(emptyParent);
  const [showDna, setShowDna] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const results = useRef<HTMLDivElement>(null);
  const { ref: resultsEdge, entry } = useIntersection();
  // Comparing the tests takes longer than the litter itself, so it must not slow down the form
  const laterSire = useDeferredValue(sire);
  const laterDam = useDeferredValue(dam);

  const ready = [sire, dam].every(p => p.color || Object.values(p.dna).some(Boolean));
  const litter = useMemo(() => (ready ? cross(sire, dam) : null), [sire, dam, ready]);
  const colors = litter && "colors" in litter ? litter.colors.filter(c => c.p >= MIN_SHOWN) : [];
  const estimated = !!litter && "colors" in litter && litter.estimated;

  const bothMarked = sire.white === "some" && dam.white === "some";
  const piebaldTested = [sire, dam].every(p => p.dna.S);

  // Two red parents can have black or brindle puppies only through a parent that is e/e, or when both carry recessive black (a)
  const redParents = [sire, dam].every(p => lookOfColor(p.color)?.pattern === "sable");
  const bothCarryBlack = [sire, dam].every(p => p.dna.A?.endsWith("/a"));
  const darkFromRed = redParents && !bothCarryBlack && colors.some(c => c.pattern === "solid" || c.pattern === "brindle");

  const hasRare = !!litter && "colors" in litter && litter.colors.length > colors.length;
  const hasShades = colors.some(c => hasShade(c.pattern));
  const whiteText = litter && "colors" in litter && piebaldTested
    ? `White, from the piebald gene only: ${pct(litter.white.piebald)} piebald or mostly white, ${pct(litter.white.some)} with one copy (usually little or no white), ${pct(litter.white.little)} without the gene.`
    : null;
  // The same notes are used on the page and in the PDF
  const notes = [estimated && ESTIMATE_NOTE, hasRare && RARE_NOTE, hasShades && SHADE_NOTE, !whiteText && WHITE_NOTE]
    .filter(note => typeof note === "string");
  const resultsBelow = !!entry && !entry.isIntersecting && entry.boundingClientRect.top > 0;

  const setBoth = (father: Parent, mother: Parent) => {
    setSire(father);
    setDam(mother);
  };

  const save = async () => {
    const dogs = (part: string) => [...(root.current?.querySelectorAll<SVGSVGElement>(`${part} svg[data-dog]`) ?? [])];
    const parentDogs = dogs("[data-pdf=parents]");
    const puppyDogs = dogs("[data-pdf=puppies]");
    const { parents, tests } = litterPdfTexts(sire, dam);
    setSaving(true);
    setSaveFailed(false);
    try {
      await downloadLitterPdf({
        parents: parents.map((parent, i) => ({ ...parent, dog: [sire, dam][i].color ? parentDogs[i] : null })),
        puppies: colors.map((c, i) => ({ name: describeLook(c), p: c.p, dog: puppyDogs[i] })),
        tests,
        notes: [
          darkFromRed && `${DARK_FROM_RED.title} ${DARK_FROM_RED.text}`,
          bothMarked && `${BOTH_MARKED.title}. ${BOTH_MARKED.text}`,
          ...notes, whiteText,
        ].filter(note => typeof note === "string"),
      });
    } catch {
      setSaveFailed(true);
    }
    setSaving(false);
  };

  return (
    <Stack spacing="xl" ref={root}>
      <Group position="apart">
        <Text>Describe both parents to see which colors their puppies can have.</Text>
        <Group spacing="xs">
          <Button variant="light" size="xs" onClick={() => setBoth(EXAMPLE_SIRE, EXAMPLE_DAM)}>Show an example</Button>
          <Button variant="light" size="xs" onClick={() => setSire(EL_TORO)}>El Toro Valiente as father</Button>
          <Button variant="default" size="xs" onClick={() => setBoth(emptyParent(), emptyParent())}>Clear</Button>
        </Group>
      </Group>
      <Box sx={theme => ({
        display: "grid",
        gridTemplateColumns: "minmax(0, 3fr) minmax(0, 2fr)",
        gap: theme.spacing.xl,
        alignItems: "start",
        [theme.fn.smallerThan("md")]: { gridTemplateColumns: "minmax(0, 1fr)" },
      })}>
        <Stack spacing="md">
          <Switch label="I have DNA test results" checked={showDna} onChange={e => setShowDna(e.currentTarget.checked)} />
          <SimpleGrid cols={2} spacing="md" breakpoints={[{ maxWidth: "sm", cols: 1 }]} sx={{ alignItems: "start" }} data-pdf="parents">
            <ParentForm title="Father" value={sire} showDna={showDna} onChange={setSire} />
            <ParentForm title="Mother" value={dam} showDna={showDna} onChange={setDam} />
          </SimpleGrid>
        </Stack>
        <Box ref={results} sx={theme => ({ scrollMarginTop: 16, [theme.fn.largerThan("md")]: { position: "sticky", top: 16 } })}>
          <Stack spacing="md" aria-live="polite" ref={resultsEdge}>
            <Group position="apart">
              <Title order={2} fz="lg">Puppy colors</Title>
              {colors.length > 0 && (
                <Button variant="light" size="xs" leftIcon={<IconDownload size="1rem" />} loading={saving} onClick={save}>Download as PDF</Button>
              )}
            </Group>
            {saveFailed && <Alert color="red">The PDF could not be made. Please try again, or use another browser.</Alert>}
            {!litter && <Text>Choose a color or enter a DNA result for both parents.</Text>}
            {litter && "error" in litter && <Alert color="red">{litter.error}</Alert>}
            {colors.length > 0 && <>
              <List listStyleType="none" spacing={4} data-pdf="puppies" styles={{ item: { whiteSpace: "normal" }, itemWrapper: { display: "block" } }}>
                {colors.map(c => {
                  const coat: Coat = { pigment: c.pigment, pattern: c.pattern, mask: c.mask, white: "little" };
                  const note = standardNote(coat);
                  return (
                    <List.Item key={describeLook(c)}>
                      <UnstyledButton w="100%" p={4} onClick={() => onExplore(coat)} sx={theme => ({
                        borderRadius: theme.radius.md,
                        "&:hover": { backgroundColor: theme.colorScheme === "dark" ? theme.colors.dark[6] : theme.colors.gray[0] },
                      })}>
                        <Group noWrap>
                          <Box w={96} sx={{ flexShrink: 0 }}>
                            <AmstaffIllustration coat={coat} label="" />
                          </Box>
                          <Box sx={{ flex: 1 }}>
                            <Group spacing={6} noWrap>
                              <Text>{describeLook(c)}</Text>
                              {note && <StandardWarning note={note} />}
                            </Group>
                            <Progress value={c.p * 100} size="sm" mt={4} aria-hidden />
                          </Box>
                          <Text fw={700} w="3rem" align="right">{pct(c.p)}</Text>
                        </Group>
                      </UnstyledButton>
                    </List.Item>
                  );
                })}
              </List>
              <Text size="sm" color="dimmed">Click a puppy to see in the gene explorer an example of genes that give its color.</Text>
              {darkFromRed && (
                <Alert title={DARK_FROM_RED.title}>
                  {DARK_FROM_RED.text}
                </Alert>
              )}
              {bothMarked && (
                <Alert color="orange" title={BOTH_MARKED.title}>
                  {BOTH_MARKED.text}
                </Alert>
              )}
              <TestAdvice sire={laterSire} dam={laterDam} />
              {whiteText && <Text>{whiteText}</Text>}
              {notes.length > 0 && (
                <Accordion variant="contained" radius="md">
                  <Accordion.Item value="notes">
                    <Accordion.Control><Text size="sm" fw={500}>About these percentages</Text></Accordion.Control>
                    <Accordion.Panel>
                      <Stack spacing="xs">
                        {notes.map(note => <Text key={note} size="sm">{note}</Text>)}
                      </Stack>
                    </Accordion.Panel>
                  </Accordion.Item>
                </Accordion>
              )}
            </>}
          </Stack>
        </Box>
      </Box>
      {/* On small screens the results are far below the form, so the main ones stay in view */}
      {resultsBelow && litter && (
        <Paper shadow="md" withBorder px="md" py="xs" pos="fixed" left={0} right={0} bottom={0} sx={theme => ({
          zIndex: 100,
          [theme.fn.largerThan("md")]: { display: "none" },
        })}>
          <Group noWrap position="apart">
            <Text size="sm" fw={500} lineClamp={2}>
              {"error" in litter ? litter.error : colors.slice(0, 2).map(c => `${describeLook(c)} ${pct(c.p)}`).join(" · ")}
            </Text>
            <Button size="xs" sx={{ flexShrink: 0 }} onClick={() => results.current?.scrollIntoView({ behavior: "smooth" })}>See all</Button>
          </Group>
        </Paper>
      )}
    </Stack>
  );
}
