import { calcularImcSchema, toFieldErrors } from "@/services/imc/schema";
import { ImcCalculator } from "@/services/imc/actions/ImcCalculator";

const calculator = new ImcCalculator();

/**
 * API interna do próprio Next.js: POST /api/imc
 * Body: { "peso": 70, "altura": 1.75 } → { peso, altura, imc, classificacao }
 * Usa a mesma regra da Server Action, sem depender de backend externo.
 */
export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  const parsed = calcularImcSchema.safeParse(body);

  if (!parsed.success) {
    return Response.json(
      { statusCode: 400, message: "Dados inválidos.", errors: toFieldErrors(parsed.error) },
      { status: 400 },
    );
  }

  return Response.json(calculator.calcular(parsed.data));
}
