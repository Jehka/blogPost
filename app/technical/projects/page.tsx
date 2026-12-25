import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Projects",
  description: "Hardware and software projects by Jehkaran Singh.",
};

const projects = [
  // ── MINERVA ──────────────────────────────────────────────────────
  {
    title: "MINERVA P1 — CDC Heterogeneous FIFO Arbiter & Timestamp Engine",
    description:
      "Clock-domain-crossing arbitration engine in SystemVerilog featuring a round-robin arbiter, heterogeneous FIFO depth management, and per-channel timestamp tagging. Synthesized on Xilinx XC7Z020 (321 LUTs, 365 FFs, 4× RAMB36). Hardware-verified via UART on Zedboard using Vivado 2025.1.",
    tags: ["SystemVerilog", "CDC", "FIFO", "Vivado", "Zedboard", "UART"],
    status: "Complete",
    github: "https://github.com/Jehka/hetrogeneousCDCArbitrer",
  },
  {
    title: "MINERVA P2 — 5-Stage Pipelined RV32I CPU",
    description:
      "32-bit RISC-V CPU in SystemVerilog with a classic 5-stage pipeline (IF/ID/EX/MEM/WB), full data hazard forwarding (EX-EX, MEM-EX), load-use stall detection, and branch flush. Hardware-verified on Zedboard running bubble sort with sorted output confirmed over UART.",
    tags: ["SystemVerilog", "RISC-V", "Pipelining", "Vivado", "Zedboard", "UART"],
    status: "Complete",
    github: "https://github.com/Jehka/RISCV",
  },
  {
    title: "MINERVA P3 — Cache Controller & DMA Engine",
    description:
      "Direct-mapped cache controller with hit/miss handling and a scatter-gather DMA engine. Sits between the P2 RISC-V CPU and a slower backing memory. AXI4 master interface, configurable burst length, interrupt-driven completion.",
    tags: ["SystemVerilog", "Cache", "DMA", "AXI4", "RTL Design"],
    status: "In Progress",
    github: "https://github.com/Jehka/P4_RISCV",
  },
  {
    title: "MINERVA P4 — AXI Crossbar Interconnect",
    description:
      "Parameterizable AXI crossbar connecting the RISC-V CPU, cache controller, DMA engine, and peripherals. Multi-master multi-slave arbitration with address decoding and full AXI4 handshake compliance.",
    tags: ["SystemVerilog", "AXI4", "Interconnect", "RTL Design"],
    status: "In Progress",
    github: "https://github.com/Jehka/P4_RISCV",
  },
  {
    title: "MINERVA P5 — Fault Injection Framework & OpenLane Tapeout",
    description:
      "Hardware fault injection framework targeting pipeline registers of the P2 RISC-V CPU. Single-event upset simulation with error detection and correction circuits. Full RTL-to-GDS flow through OpenLane on the SKY130 PDK.",
    tags: ["SystemVerilog", "Fault Injection", "OpenLane", "SKY130", "RTL-to-GDS"],
    status: "In Progress",
    github: "https://github.com/Jehka/minervaPortfolio",
  },
  // ── Standalone ───────────────────────────────────────────────────
  {
    title: "AXI-Lite Hardware Accelerator with Firmware Control",
    description:
      "AXI-Lite slave with register file, control FSM, and datapath. Synthesized in Vivado, verified via directed testbenches, driven by bare-metal firmware on FPGA. MMIO address decode; FSM: IDLE→EXEC→DONE; firmware polls status register for completion.",
    tags: ["AXI-Lite", "Verilog", "Vivado", "Firmware", "MMIO"],
    status: "Complete",
    github: "https://github.com/Jehka/fpgaAxiAccelerator",
  },
  {
    title: "Multichannel Signal Processing System",
    description:
      "3-channel round-robin SPI ADC pipeline with per-channel AXI-Lite accelerators for FIR filtering. On-fabric DSP algorithms for edge computing without host dependency. Arch: Arbitrated SPI master → dedicated FIR blocks → central DSP core via AXI-Lite fabric.",
    tags: ["FPGA", "SPI", "FIR", "AXI-Lite", "DSP"],
    status: "In Progress",
    github: "https://github.com/Jehka/multiSignalProcessing",
  },
  {
    title: "FPGA-Based Optical Sensor Acquisition System",
    description:
      "Mixed-signal FPGA pipeline: SPI ADC master, synchronous FIFO, UART TX in Verilog RTL. Deterministic 1 kHz streaming. 16-deep FIFO decouples acquisition/UART domains. CDC via gray-coded pointers, verified with ModelSim directed testbench.",
    tags: ["FPGA", "Verilog", "SPI", "UART", "CDC", "ModelSim"],
    status: "Complete",
    github: "https://github.com/Jehka/opticalFPGADataAcquistion",
  },
];

export default function ProjectsPage() {
  return (
    <main className="projects-page">
      <div className="projects-content">
        <header className="projects-header">
          <p className="now-eyebrow">Hardware & Software</p>
          <h1 className="projects-title">Projects</h1>
          <p className="projects-lead">
            RTL design, FPGA systems, and embedded pipelines.
            All projects are open source.
          </p>
          <div className="tech-nav">
            <Link href="/portfolio" className="tech-nav-link">← Portfolio</Link>
            <Link href="/technical" className="tech-nav-link">Technical Writing →</Link>
          </div>
        </header>

        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.title} className="project-card">
              <div className="project-card-header">
                <h2 className="project-title">{project.title}</h2>
                <span className={`project-status ${project.status === "In Progress" ? "project-status--active" : ""}`}>
                  {project.status}
                </span>
              </div>
              <p className="project-description">{project.description}</p>
              <div className="project-footer">
                <div className="project-tags">
                  {project.tags.map((t) => (
                    <span key={t} className="meta-tag">{t}</span>
                  ))}
                </div>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-github"
                >
                  GitHub →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}