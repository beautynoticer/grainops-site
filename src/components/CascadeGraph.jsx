"use client";

import { useState, useEffect, useRef } from "react";
import * as d3 from "d3";
import { tokens } from "@/lib/tokens";
import { cascadeNodes, cascadeLinks } from "@/lib/data";

export default function CascadeGraph() {
  const svgRef = useRef(null);
  const [hoveredNode, setHoveredNode] = useState(null);
  const [selectedNode, setSelectedNode] = useState(null);
  const simulationRef = useRef(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const container = svgRef.current.parentElement;
    const width = container.clientWidth;
    const height = 440;

    d3.select(svgRef.current).selectAll("*").remove();
    const svg = d3.select(svgRef.current)
      .attr("width", width)
      .attr("height", height)
      .attr("viewBox", `0 0 ${width} ${height}`);

    // Deep copy to avoid D3 mutating shared data
    const nodes = cascadeNodes.map((d) => ({ ...d }));
    const links = cascadeLinks.map((d) => ({ ...d }));

    const simulation = d3.forceSimulation(nodes)
      .force("link", d3.forceLink(links).id((d) => d.id).distance(95))
      .force("charge", d3.forceManyBody().strength(-320))
      .force("center", d3.forceCenter(width / 2, height / 2))
      .force("x", d3.forceX((d) => (d.stage / 5) * (width - 120) + 60).strength(0.35))
      .force("y", d3.forceY(height / 2).strength(0.1))
      .force("collision", d3.forceCollide(42));

    simulationRef.current = simulation;

    const defs = svg.append("defs");
    defs.append("marker")
      .attr("id", "cascade-arrow")
      .attr("viewBox", "0 -5 10 10")
      .attr("refX", 26).attr("refY", 0)
      .attr("markerWidth", 6).attr("markerHeight", 6)
      .attr("orient", "auto")
      .append("path")
      .attr("d", "M0,-5L10,0L0,5")
      .attr("fill", tokens.colors.slateLight);

    const link = svg.append("g")
      .selectAll("line")
      .data(links)
      .join("line")
      .attr("stroke", tokens.colors.slateLight)
      .attr("stroke-width", 1.5)
      .attr("stroke-opacity", 0.35)
      .attr("marker-end", "url(#cascade-arrow)");

    const node = svg.append("g")
      .selectAll("g")
      .data(nodes)
      .join("g")
      .style("cursor", "pointer");

    node.append("circle")
      .attr("r", 19)
      .attr("fill", (d) => tokens.stageColors[d.stage])
      .attr("stroke", "#fff")
      .attr("stroke-width", 2.5)
      .attr("opacity", 0.92);

    node.append("text")
      .text((d) => d.stage)
      .attr("text-anchor", "middle")
      .attr("dy", 5)
      .attr("fill", "#fff")
      .attr("font-size", 12)
      .attr("font-weight", 700)
      .attr("font-family", "Inter, sans-serif");

    node.append("text")
      .text((d) => d.label)
      .attr("text-anchor", "middle")
      .attr("dy", 34)
      .attr("fill", tokens.colors.slateDark)
      .attr("font-size", 11)
      .attr("font-weight", 500)
      .attr("font-family", "Inter, sans-serif");

    node
      .on("mouseover", (e, d) => setHoveredNode(d))
      .on("mouseout", () => setHoveredNode(null))
      .on("click", (e, d) =>
        setSelectedNode((prev) => (prev?.id === d.id ? null : d))
      );

    simulation.on("tick", () => {
      link
        .attr("x1", (d) => d.source.x)
        .attr("y1", (d) => d.source.y)
        .attr("x2", (d) => d.target.x)
        .attr("y2", (d) => d.target.y);
      node.attr("transform", (d) => `translate(${d.x},${d.y})`);
    });

    return () => simulation.stop();
  }, []);

  const activeNode = selectedNode || hoveredNode;

  return (
    <div className="relative">
      <svg ref={svgRef} className="w-full" style={{ height: 440 }} />
      {activeNode && (
        <div className="absolute bottom-4 left-4 right-4 p-4 rounded-lg shadow-lg bg-white"
          style={{ border: "1px solid rgba(148,163,184,0.25)" }}>
          <div className="flex items-center gap-2 mb-2">
            <span className="inline-block w-3 h-3 rounded-full"
              style={{ background: tokens.stageColors[activeNode.stage] }} />
            <span className="font-semibold font-serif" style={{ color: tokens.colors.slateDark }}>
              {activeNode.label}
            </span>
            <span className="text-xs px-2 py-0.5 rounded-full"
              style={{
                background: `${tokens.stageColors[activeNode.stage]}20`,
                color: tokens.stageColors[activeNode.stage],
              }}>
              Stage {activeNode.stage}
            </span>
          </div>
          <p className="text-sm mb-2" style={{ color: tokens.colors.slate }}>
            {activeNode.desc}
          </p>
          <div className="flex flex-wrap gap-1">
            {activeNode.examples.map((ex, i) => (
              <span key={i} className="text-xs px-2 py-1 rounded"
                style={{ background: "rgba(71,85,105,0.05)", color: tokens.colors.slate }}>
                {ex}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
