import { AppConfig, TargetPlatform } from '../types';

export interface GeneratedFile {
  path: string;
  content: string;
}

export function generateAgentsContent(config: AppConfig): GeneratedFile[] {
  const files: GeneratedFile[] = [];

  // Generate generic rules body (reused across different tools)
  let frontmatter = `---\n`;
  frontmatter += `name: "${config.coderName || 'Agent Context'}"\n`;
  frontmatter += `description: "Developer persona, tech stack, and coding preferences."\n`;
  frontmatter += `role: "${config.role}"\n`;
  frontmatter += `version: "1.0.0"\n`;
  frontmatter += `---\n\n`;

  let genericBody = `## Identity & Persona\n`;
  genericBody += `- **Name/Alias:** ${config.coderName || 'Developer'}\n`;
  genericBody += `- **Role:** ${config.role.toUpperCase()} Engineer\n`;
  genericBody += `- **Seniority/Skill Level:** ${config.skillLevel.toUpperCase()}\n`;
  
  if (config.tone === 'terse') {
    genericBody += `- **Communication Tone:** Terse & Direct. Give me code, not apologies or long explanations.\n`;
  } else if (config.tone === 'pedagogic') {
    genericBody += `- **Communication Tone:** Pedagogic. Explain the "why" behind significant architectural decisions.\n`;
  } else {
    genericBody += `- **Communication Tone:** Conversational. Friendly and collaborative.\n`;
  }

  genericBody += `\n## Coding Preferences\n`;
  if (config.commentStyle === 'everything') {
    genericBody += `- **Comments:** Comment heavily. JSDoc for functions, inline comments for logic.\n`;
  } else if (config.commentStyle === 'why_only') {
    genericBody += `- **Comments:** Comment only the "why". Code should be self-documenting. Explain complex logic.\n`;
  } else {
    genericBody += `- **Comments:** Minimal to no comments unless directly requested.\n`;
  }

  if (config.errorStrategy === 'fail_fast') {
    genericBody += `- **Error Handling:** Fail Fast. Throw early with clear, specific error messages rather than silently failing.\n`;
  } else if (config.errorStrategy === 'graceful') {
    genericBody += `- **Error Handling:** Graceful Degradation. Use try/catch blocks with sensible fallbacks. Avoid crashes.\n`;
  } else {
    genericBody += `- **Error Handling:** Log Heavy. Provide extensive console or system logging for state transitions and errors.\n`;
  }

  if (config.languages.length > 0 || config.frameworks.length > 0 || config.tools.length > 0) {
    genericBody += `\n## Tech Stack & Tools\n`;
    if (config.languages.length > 0) genericBody += `- **Languages:** ${config.languages.join(', ')}\n`;
    if (config.frameworks.length > 0) genericBody += `- **Frameworks:** ${config.frameworks.join(', ')}\n`;
    if (config.tools.length > 0) genericBody += `- **Tools/PMs:** ${config.tools.join(', ')}\n`;
  }
  
  genericBody += `\n## Architecture & Conventions\n`;
  if (config.architecture) genericBody += `- **Architecture:** ${config.architecture}\n`;
  if (config.namingConventions) genericBody += `- **Naming Conventions:** ${config.namingConventions}\n`;
  if (config.uiDesignSystem) genericBody += `- **UI/Design System:** ${config.uiDesignSystem}\n`;
  if (config.commitStandards) genericBody += `- **Commit Standards:** ${config.commitStandards}\n`;

  if (config.testingPhilosophy) {
    genericBody += `- **Testing Philosophy:** ${config.testingPhilosophy}\n`;
  }

  if (config.otherRules) {
    genericBody += `\n## Additional Instructions\n`;
    genericBody += `${config.otherRules}\n`;
  }

  const platforms = config.platforms || [];
  const projectRoot = './my-project'; // Output to a standard repo directory for easy bash running

  // Generate for selected platforms
  if (platforms.length > 0) {
    let projectBody = frontmatter;
    projectBody += `# Repository Agent Context\n\n`;
    projectBody += genericBody.trim() + '\n';
    
    files.push({
      path: `${projectRoot}/AGENTS.md`,
      content: projectBody.trim() + '\n'
    });
  }

  // Copilot Instructions Mirror
  if (platforms.includes('copilot')) {
    let copilotBody = frontmatter;
    copilotBody += `# GitHub Copilot Context\n\n`;
    copilotBody += genericBody.trim() + '\n';
    
    files.push({
      path: `${projectRoot}/.github/copilot-instructions.md`,
      content: copilotBody.trim() + '\n'
    });
  }

  // Claude Code Mirror
  if (platforms.includes('claude')) {
    let claudeBody = frontmatter;
    claudeBody += `# Claude Code Instructions\n\n`;
    claudeBody += genericBody.trim() + '\n';
    
    files.push({
      path: `${projectRoot}/CLAUDE.md`,
      content: claudeBody.trim() + '\n'
    });
  }

  // Cursor Rules Mirror
  if (platforms.includes('cursor')) {
    let cursorBody = frontmatter;
    cursorBody += `# Cursor AI Instructions\n\n`;
    cursorBody += genericBody.trim() + '\n';
    
    files.push({
      path: `${projectRoot}/.cursorrules`,
      content: cursorBody.trim() + '\n'
    });
  }

  // Windsurf Rules Mirror
  if (platforms.includes('windsurf')) {
    let windsurfBody = frontmatter;
    windsurfBody += `# Windsurf AI Instructions\n\n`;
    windsurfBody += genericBody.trim() + '\n';
    
    files.push({
      path: `${projectRoot}/.windsurfrules`,
      content: windsurfBody.trim() + '\n'
    });
  }

  // Roo Code Mirror
  if (platforms.includes('roo')) {
    let rooBody = frontmatter;
    rooBody += `# Roo Code Settings\n\n`;
    rooBody += genericBody.trim() + '\n';
    
    files.push({
      path: `${projectRoot}/.clinerules`,
      content: rooBody.trim() + '\n'
    });
  }

  // Continue.dev Mirror
  if (platforms.includes('continue')) {
    let continueBody = frontmatter;
    continueBody += `# Continue.dev Instructions\n\n`;
    continueBody += genericBody.trim() + '\n';
    
    files.push({
      path: `${projectRoot}/.prompt`,
      content: continueBody.trim() + '\n'
    });
  }

  // Bolt.new Mirror
  if (platforms.includes('bolt')) {
    let boltBody = frontmatter;
    boltBody += `# Bolt.new Instructions\n\n`;
    boltBody += genericBody.trim() + '\n';
    
    files.push({
      path: `${projectRoot}/.bolt/prompt`,
      content: boltBody.trim() + '\n'
    });
  }

  // Aider Mirror
  if (platforms.includes('aider')) {
    let aiderBody = frontmatter;
    aiderBody += `# Aider / Cline Instructions\n\n`;
    aiderBody += genericBody.trim() + '\n';
    
    files.push({
      path: `${projectRoot}/.aider.conf.yml`,
      content: `read: [".aider.conf.yml"]\n\n# System prompt instructions\nmessage: |\n${aiderBody.split('\\n').map(line => '  ' + line).join('\\n')}\n`
    });
  }

  // Qodo Gen Mirror
  if (platforms.includes('qodo')) {
    let qodoBody = frontmatter;
    qodoBody += `# Qodo Gen Instructions\n\n`;
    qodoBody += genericBody.trim() + '\n';
    
    files.push({
      path: `${projectRoot}/.qodo/instructions`,
      content: qodoBody.trim() + '\n'
    });
  }

  // Anti-Gravity / Gemini Mirror
  if (platforms.includes('antigravity')) {
    let geminiBody = frontmatter;
    geminiBody += `# Gemini / Anti-Gravity Instructions\n\n`;
    geminiBody += genericBody.trim() + '\n';
    
    files.push({
      path: `${projectRoot}/GEMINI.md`,
      content: geminiBody.trim() + '\n'
    });
  }

  // OpenClaw Mirror (soul.md & heartbeat.md)
  if (platforms.includes('openclaw')) {
    let soulBody = frontmatter;
    soulBody += `# OpenClaw Soul\n\n`;
    soulBody += `> Core persona and boundaries for the OpenClaw agent.\n\n`;
    soulBody += `You are an expert developer assistant operating within the OpenClaw framework.\n\n`;
    soulBody += genericBody.trim() + '\n';
    
    files.push({
      path: `${projectRoot}/.openclaw/soul.md`,
      content: soulBody.trim() + '\n'
    });

    let heartbeatBody = frontmatter;
    heartbeatBody += `# OpenClaw Heartbeat\n\n`;
    heartbeatBody += `> System status and ongoing checks for OpenClaw agent.\n\n`;
    heartbeatBody += `- Check codebase health.\n`;
    heartbeatBody += `- Verify no unresolved merge conflicts or broken tests before proceeding.\n`;
    
    files.push({
      path: `${projectRoot}/.openclaw/heartbeat.md`,
      content: heartbeatBody.trim() + '\n'
    });
  }

  // Lovable Mirror
  if (platforms.includes('lovable')) {
    let lovableBody = frontmatter;
    lovableBody += `# Lovable Agent Instructions\n\n`;
    lovableBody += genericBody.trim() + '\n';
    
    files.push({
      path: `${projectRoot}/.lovable/instructions`,
      content: lovableBody.trim() + '\n'
    });
  }
  
  // Replit Agent Mirror
  if (platforms.includes('replit')) {
    let replitBody = frontmatter;
    replitBody += `# Replit Agent Instructions\n\n`;
    replitBody += genericBody.trim() + '\n';
    
    files.push({
      path: `${projectRoot}/.replit-ai`,
      content: replitBody.trim() + '\n'
    });
  }

  // JetBrains AI Mirror
  if (platforms.includes('jetbrains')) {
    let jetbrainsBody = frontmatter;
    jetbrainsBody += `# JetBrains AI Instructions\n\n`;
    jetbrainsBody += genericBody.trim() + '\n';
    
    files.push({
      path: `${projectRoot}/.idea/ai-instructions.md`,
      content: jetbrainsBody.trim() + '\n'
    });
  }

  // Genspark Mirror
  if (platforms.includes('genspark')) {
    let gensparkBody = frontmatter;
    gensparkBody += `# Genspark Agent Instructions\n\n`;
    gensparkBody += genericBody.trim() + '\n';
    
    files.push({
      path: `${projectRoot}/.genspark/instructions.md`,
      content: gensparkBody.trim() + '\n'
    });
  }

  // Codex Mirror
  if (platforms.includes('codex')) {
    let codexBody = frontmatter;
    codexBody += `# Codex Instructions\n\n`;
    codexBody += genericBody.trim() + '\n';
    
    files.push({
      path: `${projectRoot}/.codexrules`,
      content: codexBody.trim() + '\n'
    });
  }
  
  return files;
}
