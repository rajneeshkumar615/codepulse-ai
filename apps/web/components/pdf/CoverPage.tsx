import { View, Text } from "@react-pdf/renderer";
import { styles } from "./styles";

interface Props {
  project: any;
  report: any;
}

export default function CoverPage({
  project,
  report,
}: Props) {
  return (
    <View style={styles.section}>
      <Text style={styles.title}>CodePulse AI</Text>

      <Text style={styles.subtitle}>
        Developer Intelligence Report
      </Text>

      <Text style={styles.text}>
        Repository: {project.name}
      </Text>

      <Text style={styles.text}>
        Score: {report.score}/100
      </Text>

      <Text style={styles.text}>
        Health: {report.health}
      </Text>
    </View>
  );
}