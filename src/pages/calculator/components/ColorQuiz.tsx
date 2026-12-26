import { useState } from "react";

import { Alert, Box, Button, Group, SimpleGrid, Stack, Text, Title } from "@mantine/core";

import { PATTERNS, PIGMENTS } from "../coats";
import { coatName } from "../genetics";
import { AmstaffIllustration } from "./AmstaffIllustration";
import type { Coat, QuizQuestion } from "../types";

// The mask makes the dark pigment visible on fawn dogs too, and one shade for all keeps the coat from giving the answer away
const COATS: Coat[] = PATTERNS.flatMap(({ pattern }) =>
  PIGMENTS.map(({ pigment }) => ({ pigment, pattern, mask: pattern !== "solid", white: "little" as const, tone: "fawn" as const })));

const nameOf = ({ pigment, pattern }: Coat) => coatName(pigment, pattern);

function shuffled<T>(items: T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function newQuestion(previous?: string): QuizQuestion {
  const [coat, ...others] = shuffled(COATS.filter(c => nameOf(c) !== previous));
  // Wrong answers share the pattern or the pigment, so they are not too easy to rule out
  const similar = others.filter(c => c.pattern === coat.pattern || c.pigment === coat.pigment);
  const answer = nameOf(coat);
  return { coat, answer, options: shuffled([answer, ...similar.slice(0, 3).map(nameOf)]) };
}

export function ColorQuiz() {
  const [question, setQuestion] = useState(() => newQuestion());
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState({ right: 0, total: 0 });

  const { coat, answer, options } = question;
  const correct = picked === answer;
  const pattern = PATTERNS.find(p => p.pattern === coat.pattern);
  const pigment = PIGMENTS.find(p => p.pigment === coat.pigment);

  const pick = (option: string) => {
    setPicked(option);
    setScore(s => ({ right: s.right + (option === answer ? 1 : 0), total: s.total + 1 }));
  };
  const next = () => {
    setQuestion(newQuestion(answer));
    setPicked(null);
  };
  const colorOf = (option: string) => (option === answer ? "green" : option === picked ? "red" : "gray");

  return (
    <Stack spacing="md" maw={560} mx="auto">
      <Group position="apart">
        <Title order={2} fz="lg">What color is this AmStaff?</Title>
        <Text size="sm" color="dimmed">Score: {score.right} of {score.total}</Text>
      </Group>
      <Box maw={420} w="100%" mx="auto">
        <AmstaffIllustration coat={coat} label="AmStaff whose color you have to guess" />
      </Box>
      <Text size="sm" color="dimmed" align="center">Tip: look at the nose. It always shows the dark pigment.</Text>
      <SimpleGrid cols={2} spacing="sm" breakpoints={[{ maxWidth: "xs", cols: 1 }]}>
        {options.map(option => (
          <Button key={option} variant={picked ? "light" : "default"} color={picked ? colorOf(option) : undefined}
            onClick={() => !picked && pick(option)} aria-disabled={!!picked}>
            {option}
          </Button>
        ))}
      </SimpleGrid>
      <Box aria-live="polite">
        {picked && (
          <Alert color={correct ? "green" : "red"} title={correct ? "Correct!" : `Not quite: this is ${answer}`}>
            <Text size="sm">{pattern?.label} pattern ({pattern?.genes}). {pigment?.note}</Text>
            <Button size="xs" mt="sm" onClick={next}>Next dog</Button>
          </Alert>
        )}
      </Box>
    </Stack>
  );
}
