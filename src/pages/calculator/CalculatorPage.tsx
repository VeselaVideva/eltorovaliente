import { memo, useCallback, useState } from "react";

import { Container, Tabs, Text, Title } from "@mantine/core";
import { IconBook, IconCalculator, IconDna, IconPalette, IconQuestionMark } from "@tabler/icons-react";

import { genotypeOfCoat, usualShade } from "./coats";
import { ColorChart } from "./components/ColorChart";
import { ColorQuiz } from "./components/ColorQuiz";
import { GeneExplorer } from "./components/GeneExplorer";
import { GeneGuide } from "./components/GeneGuide";
import { LitterCalculator } from "./components/LitterCalculator";
import type { Genotype, Shade } from "./genetics";
import type { Coat } from "./types";

const TABS = [
  { value: "calculator", label: "Calculator", Icon: IconCalculator },
  { value: "explorer", label: "Gene explorer", Icon: IconDna },
  { value: "chart", label: "Color chart", Icon: IconPalette },
  { value: "guide", label: "Gene guide", Icon: IconBook },
  { value: "quiz", label: "Quiz", Icon: IconQuestionMark },
];

// The tabs stay mounted. Without memo, every gene picked in the explorer would redraw all of them.
const Calculator = memo(LitterCalculator);
const Chart = memo(ColorChart);
const Guide = memo(GeneGuide);
const Quiz = memo(ColorQuiz);

export default function CalculatorPage() {
  const [tab, setTab] = useState<string | null>("calculator");
  const [genotype, setGenotype] = useState<Genotype>(() =>
    genotypeOfCoat({ pigment: "black", pattern: "brindle", mask: true, white: "little" }));
  const [shade, setShade] = useState<Shade>("medium");
  const [layout, setLayout] = useState(0);

  const explore = useCallback((coat: Coat) => {
    setGenotype(genotypeOfCoat(coat));
    setShade(!coat.tone || coat.tone === "cream" ? usualShade(coat) : coat.tone);
    setLayout(coat.layout ?? 0);
    setTab("explorer");
    window.scrollTo({ top: 0 });
  }, []);

  return (
    <Container size="lg">
      <Title order={1} fz="xl" align="center" mb="sm" className="section-title">
        AmStaff color genetics calculator
      </Title>
      <Text align="center" color="dimmed" mb="xl">
        Predict a litter, play with the genes and learn why AmStaffs come in so many colors.
      </Text>
      <Tabs value={tab} onTabChange={setTab}>
        <Tabs.List mb="xl">
          {TABS.map(({ value, label, Icon }) => (
            <Tabs.Tab key={value} value={value} icon={<Icon size="1rem" />}>{label}</Tabs.Tab>
          ))}
        </Tabs.List>
        <Tabs.Panel value="calculator"><Calculator onExplore={explore} /></Tabs.Panel>
        <Tabs.Panel value="explorer"><GeneExplorer genotype={genotype} shade={shade} layout={layout} onChange={setGenotype} onShadeChange={setShade} /></Tabs.Panel>
        <Tabs.Panel value="chart"><Chart onExplore={explore} /></Tabs.Panel>
        <Tabs.Panel value="guide"><Guide /></Tabs.Panel>
        <Tabs.Panel value="quiz"><Quiz /></Tabs.Panel>
      </Tabs>
    </Container>
  );
}
