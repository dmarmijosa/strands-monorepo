import { tool } from '@strands-agents/sdk';
import { z } from 'zod';

// Datos de ejemplo: en un caso real vendrían de una API o base de datos
const BEACHES = {
  norte: ['Cala Pregonda', 'Cavalleria', 'Cala Morell'],
  sur: ['Cala Macarella', 'Cala Turqueta', 'Cala Mitjana'],
};

export const menorcaBeachTool = tool({
  name: 'recomendar_playa_menorca',
  description:
    'Recomienda playas de Menorca según la dirección del viento. ' +
    'Con viento del norte (tramontana) conviene ir a la costa sur, y al revés.',
  inputSchema: z.object({
    viento: z
      .enum(['norte', 'sur', 'este', 'oeste'])
      .describe('Dirección de la que sopla el viento'),
  }),
  callback: ({ viento }) => {
    const costa = viento === 'norte' ? 'sur' : 'norte';
    return {
      costaRecomendada: costa,
      playas: BEACHES[costa],
    };
  },
});
