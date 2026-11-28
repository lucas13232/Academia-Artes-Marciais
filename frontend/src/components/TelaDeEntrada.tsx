import type { ReactNode } from 'react'
import { Box, Center, Group, Stack, Text, ThemeIcon, Title } from '@mantine/core'


// Moldura do Login e do Cadastro: faixa da clínica à esquerda, formulário à direita
export function TelaDeEntrada({ children }: { children: ReactNode }) {
  return (
    <Box mih="100vh" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 5fr) minmax(0, 7fr)' }} className="tela-de-entrada">
      <Stack justify="space-between" p={48} bg="#e71c1c" c="white" className="faixa-da-clinica">
        <Group gap="sm">
 
          <Text fw={700} fz="lg">Academia de Artes Marciais</Text>
        </Group>

        <Box maw={360}>
          <Title order={2} fz={40} lh={1.1} c="white" mb="md">
            A recepção da academia num lugar só.
          </Title>
        
        </Box>

        <Text c="clinica.1" fz="sm">Atendimento de segunda a sexta, manhã e tarde.</Text>
      </Stack>

      <Center p="xl" bg="white">
        {children}
      </Center>
    </Box>
  )
}