import {
  Document,
  Page,
} from "@react-pdf/renderer";

import { styles } from "./styles";

import CoverPage from "./CoverPage";
import ExecutiveSummary from "./ExecutiveSummary";
import MetricsTable from "./MetricsTable";
import StrengthsWeaknesses from "./StrengthsWeaknesses";
import Recommendations from "./Recommendations";
import Roadmap from "./Roadmap";
import RiskAnalysis from "./RiskAnalysis";
import Footer from "./Footer";

interface Props {
  project: any;
  report: any;
}

export default function CodePulseReport({
  project,
  report,
}: Props) {
  return (
    <Document>

      <Page size="A4" style={styles.page} wrap>

        <CoverPage project={project} report={report} />

        <ExecutiveSummary report={report} />

        <MetricsTable report={report} />

        <StrengthsWeaknesses report={report} />

        <Recommendations report={report} />

        <Roadmap report={report} />

        <RiskAnalysis report={report} />

        <Footer />

      </Page>

    </Document>
  );
}