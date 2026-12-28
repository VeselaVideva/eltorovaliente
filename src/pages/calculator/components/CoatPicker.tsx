import { useId, useState } from "react";

import { Box, Button, Input, Modal, Paper, SimpleGrid, Stack, Text, Title, UnstyledButton } from "@mantine/core";
import { IconSelector } from "@tabler/icons-react";

import { PIGMENTS } from "../coats";
import { colorsOf, parentCoat, parentColorLabel } from "../parents";
import { AmstaffIllustration } from "./AmstaffIllustration";
import type { CoatPickerProps } from "../types";

/** Chooses the color of a parent from pictures. */
export function CoatPicker({ title, value, onChange }: CoatPickerProps) {
  const id = useId();
  const [opened, setOpened] = useState(false);
  const selected = parentColorLabel(value);

  const pick = (color: string, shade: typeof value.shade) => {
    onChange({ color, shade });
    setOpened(false);
  };

  return (
    <>
      <Input.Wrapper label="Visible color" id={id}>
        <Input component="button" type="button" id={id} aria-haspopup="dialog"
          aria-label={`${title}, visible color: ${selected || "Choose from pictures"}`}
          rightSection={<IconSelector size="1rem" />} styles={{ rightSection: { pointerEvents: "none" }, input: { cursor: "pointer" } }}
          onClick={() => setOpened(true)}>
          {selected || "Choose from pictures"}
        </Input>
      </Input.Wrapper>
      <Modal opened={opened} onClose={() => setOpened(false)} size="xl" closeButtonProps={{ "aria-label": "Close" }}
        title={<Text fw={700}>{title}: visible color</Text>}>
        <Stack spacing="lg">
          <Button variant="default" onClick={() => pick("", undefined)}>I don’t know the color</Button>
          {PIGMENTS.map(({ pigment, label, nose }) => (
            <Box key={pigment}>
              <Title order={3} fz="md">{label} pigment</Title>
              <Text size="sm" color="dimmed" mb="xs">Nose: {nose}</Text>
              <SimpleGrid cols={4} spacing="xs" breakpoints={[{ maxWidth: "sm", cols: 2 }]}>
                {colorsOf(pigment).map(({ label: name, color, shade }) => {
                  const coat = parentCoat({ ...value, color, shade, mask: "", white: "little" });
                  return (
                    <UnstyledButton key={name} aria-pressed={name === selected} onClick={() => pick(color, shade)}>
                      <Paper withBorder radius="md" p="xs" h="100%" sx={theme => ({
                        borderColor: name === selected ? theme.colors.blue[5] : undefined,
                        "&:hover": { borderColor: theme.colors.blue[5] },
                      })}>
                        {coat && <AmstaffIllustration coat={coat} label="" />}
                        <Text size="sm" align="center" mt={4}>{name}</Text>
                      </Paper>
                    </UnstyledButton>
                  );
                })}
              </SimpleGrid>
            </Box>
          ))}
        </Stack>
      </Modal>
    </>
  );
}
