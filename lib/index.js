import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "施肥NPK配比";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "fertilizer_npk",
    description: "施肥NPK配比：按参数返回明确建议。",
    parameters: {"stage":{"type":"string","description":"阶段：观叶/观花/果期/多肉/幼苗，默认观叶"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const stage = a.stage || "观叶";
  const t = { "观叶": ["20-20-20", "1:1500-2000", "均衡肥促叶"], "观花": ["15-30-15", "1:1500", "高磷促花"], "果期": ["10-30-20", "1:1500", "高磷钾"], "多肉": ["5-5-5", "1:3000", "极稀薄"], "幼苗": ["20-10-20", "1:2000", "低浓度" ] }[stage] || ["20-20-20", "1:1500", "均衡"];
  return { output: { stage, npk: t[0], dilution: t[1], tip: t[2], note: "NPK比例：N氮促叶、P磷促花促根、K钾壮枝抗逆。薄肥勤施，浓度宁低勿高。" } };
})(args),
  }));
}

export { apply, inject, name };
