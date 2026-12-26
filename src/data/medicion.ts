// Medición con GoatCounter (sin cookies). Panel: https://msegundo.goatcounter.com
// El código es público, no una clave. Para otro panel o para apagarla, define PUBLIC_GOATCOUNTER (otro código, o "no").
const valor = (import.meta.env.PUBLIC_GOATCOUNTER || 'msegundo').trim();
export const codigo = valor === 'no' ? '' : valor;
if (codigo && !/^[a-z0-9-]+$/.test(codigo)) throw new Error(`PUBLIC_GOATCOUNTER debe ser solo el código (por ejemplo "micodigo"), no "${codigo}"`);
