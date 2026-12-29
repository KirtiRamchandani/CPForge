import type { RoadmapNode } from "@cp-forge/schemas";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { MindmapCanvas } from "./MindmapCanvas";

const renderTitle = (title: string) => {
  const node: RoadmapNode = {
    id: "root",
    title,
    description: "",
    type: "root",
    status: "unseen",
    progress: 0,
    children: [],
    prerequisites: [],
    linkedProblems: [],
    linkedSheets: [],
    notes: ""
  };
  return renderToStaticMarkup(<MindmapCanvas node={node} />);
};

it("keeps complete emoji when truncating mind map titles", () => {
  const prefix = "a".repeat(20);
  expect(renderTitle(prefix + "😀more")).toContain(prefix + "…");
  expect(renderTitle("a".repeat(19) + "😀more")).toContain("a".repeat(19) + "😀…");
  expect(renderTitle("short title")).toContain("short title");
});
