import { calcularImc } from "./actions/calcularImc";
import type { ActionResult, ICalcularImcPayload, IImcResultado } from "./types";

export class ImcService {
  async calcularImc(payload: ICalcularImcPayload): Promise<ActionResult<IImcResultado>> {
    return calcularImc(payload);
  }
}
