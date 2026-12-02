import katex from "katex";
import "katex/dist/katex.min.css";

const markup = katex.renderToString(
  String.raw`p_i=\frac{\exp(z_i/T)}{\sum_j\exp(z_j/T)}`,
  { throwOnError: false },
);

export default function SoftmaxFormula() {
  return (
    <div className="formula" dangerouslySetInnerHTML={{ __html: markup }} />
  );
}
