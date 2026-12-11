/*
 * 网站内容配置：优先修改本文件。无需 npm、构建或安装依赖。
 * 视频：直接把对应 MP4 放进 assets/videos/，页面会自动替换占位画面。
 * 空链接 "" 显示 Coming soon；填入 URL 后自动变为可点击链接。
 */
window.PROJECT = {
  draft: true, // 内容全部替换后改为 false，隐藏设计预览提示。
  shortName: "TOOL GENERALIZATION",
  headline: "Different tools.",
  headlineAccent: "Same capability.",
  title: "Your Project: Generalizable Tool Use for Robotic Manipulation",
  tagline: "Exploring how robots can carry useful behaviors across tools, shapes, and interactions.",
  description: "A research project exploring generalization in robotic tool use.",
  authors: [
    { name: "First Author", url: "", marker: "1,*" },
    { name: "Second Author", url: "", marker: "1,*" },
    { name: "Third Author", url: "", marker: "2" }
  ],
  affiliation: "¹ Your University   ² Collaborating Institution   * Equal contribution",
  resources: [
    { label: "Paper", icon: "paper", url: "" },
    { label: "Code", icon: "code", url: "" },
    { label: "Video", icon: "play", url: "#overview-video" },
    { label: "Supplementary", icon: "file", url: "" }
  ],
  researchQuestion: "Can a robot transfer what a tool does, even when the tool itself changes?",
  abstract: "[Replace with your paper abstract.] Introduce the tool-generalization problem, explain your key idea, and describe how you evaluate transfer to new tools. Use this space to state your actual contributions and findings.",
  overview: { src: "assets/videos/overview.mp4", poster: "", label: "Project overview video" },
  // 分组与任务均为可替换的排版示例，不代表你的方法已经完成这些实验。
  categories: ["All experiments", "Tool variation", "Cross-category", "Long-horizon"],
  experiments: [
    { id: "scoop", title: "Scooping", category: "Tool variation", description: "Different shapes, shared contact intent.", src: "assets/videos/scoop.mp4", poster: "", accent: "sage", tool: "scoop", tags: ["Source tool", "Unseen tool"] },
    { id: "sweep", title: "Sweeping", category: "Tool variation", description: "Transfer an interaction across tool geometries.", src: "assets/videos/sweep.mp4", poster: "", accent: "sand", tool: "sweep", tags: ["Shape variation", "Target interaction"] },
    { id: "pour", title: "Pouring", category: "Cross-category", description: "Explore functional similarities across objects.", src: "assets/videos/pour.mp4", poster: "", accent: "blue", tool: "pour", tags: ["New category", "Shared function"] },
    { id: "scrape", title: "Scraping", category: "Cross-category", description: "Study transfer beyond a familiar tool category.", src: "assets/videos/scrape.mp4", poster: "", accent: "rose", tool: "scrape", tags: ["New geometry", "Contact behavior"] },
    { id: "hook", title: "Hooking", category: "Tool variation", description: "Use a different tool to achieve a familiar intent.", src: "assets/videos/hook.mp4", poster: "", accent: "blue", tool: "hook", tags: ["Tool variation", "Object interaction"] },
    { id: "sequence", title: "Multi-step tool use", category: "Long-horizon", description: "Show how tool use fits into a longer sequence.", src: "assets/videos/sequence.mp4", poster: "", accent: "sage", tool: "sequence", tags: ["Task sequence", "Long-horizon"] }
  ],
  methodIntro: "Present the bridge between an observed interaction and successful tool use in a new setting.",
  methodSteps: [
    { title: "Observe the interaction", text: "[Step 1] Describe the input to your method: demonstrations, images, point clouds, or another observation." },
    { title: "Represent the function", text: "[Step 2] Explain the representation or mechanism that enables your method to generalize." },
    { title: "Transfer to a new tool", text: "[Step 3] Explain how a target tool and scene become an executable robot behavior." }
  ],
  methodImage: "", // 例如 "assets/images/method.png"；留空显示设计示意图。
  methodImageAlt: "Overview of the proposed tool-generalization method",
  methodCaption: "Replace this illustrative pipeline with your actual method figure and caption.",
  evaluationTitle: "Beyond the training tools.",
  evaluationDescription: "[Add your evaluation protocol.] Define the tool splits, task setup, number of trials, and the metric used in the table.",
  results: {
    columns: ["Method", "Seen tools", "Unseen tools", "New categories"],
    rows: [
      { label: "Baseline A", values: ["—", "—", "—"] },
      { label: "Baseline B", values: ["—", "—", "—"] },
      { label: "Your method", values: ["—", "—", "—"], highlight: true }
    ]
  },
  resultsNote: "— = not yet provided. Replace example columns and methods with your actual evaluation.",
  bibtex: "@misc{your_project,\n  title  = {Your Paper Title},\n  author = {Your Authors},\n  year   = {YOUR_YEAR},\n  note   = {Replace with the official citation}\n}",
  footer: "Your Laboratory · Research Project"
};
