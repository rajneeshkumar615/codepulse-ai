import { Request, Response } from "express";
import {
  exportAnalysisJson,
  exportAnalysisMarkdown,
} from "../services/export.service";

export async function exportJsonController(
  req: Request,
  res: Response
) {
  try {
    const id = req.params.id as string;

    const report = await exportAnalysisJson(id);

    return res.json({
      success: true,
      report,
    });
  } catch (err: any) {
    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
}

export async function exportMarkdownController(
  req: Request,
  res: Response
) {
  try {
  const id = req.params.id as string;

    const markdown = await exportAnalysisMarkdown(id);

    res.setHeader(
      "Content-Disposition",
      'attachment; filename="analysis.md"'
    );

    res.setHeader("Content-Type", "text/markdown");

    return res.send(markdown);
  } catch (err: any) {
    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
}