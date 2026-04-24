import { AppConfig, TargetPlatform } from '../types';

export interface GeneratedFile {
  path: string;
  content: string;
}

export function generateAgentsContent(config: AppConfig): GeneratedFile[] {
  const files: GeneratedFile[] = [];

  // Generate generic rules body (reused across different tools)
  let genericBody = `## Meta Guidelines\n`;
  genericBody += `- **Priorities:** When assisting, always prioritize **${config.priority.replace('_', ' ')}** above all else.\n`;
  
  if (config.editPref === 'patch') {
    genericBody += `- **Output Format:** Prefer minimal, concise diffs or patches when updating files to avoid unnecessary tokens.\n`;
  } else if (config.editPref === 'full_file') {
    genericBody += `- **Output Format:** Always return fully functional, complete file contents. Do NOT use placeholder comments like "// rest of code...".\n`;
  } else {
    genericBody += `- **Output Format:** For JSON/Config files, return the full file. For source code, return minimal patches or diffs.\n`;
  }

  if (config.alwaysDo.length > 0) {
    genericBody += `\n## Always Do Before Finishing\n`;
    config.alwaysDo.forEach(rule => genericBody += `- ${rule}\n`);
  }

  if (config.neverDo.length > 0) {
    genericBody += `\n## Never Do Without Asking\n`;
    config.neverDo.forEach(rule => genericBody += `- ${rule}\n`);
  }

  if (config.tools.length > 0) {
    genericBody += `\n## Tooling Preferences\n`;
    genericBody += `Assume the following tools are in use unless instructed otherwise:\n`;
    genericBody += `- **Package Managers / Tools:** ${config.tools.join(', ')}\n`;
  }
  
  if (config.testStack.length > 0) {
    genericBody += `- **Test/Lint Stack:** ${config.testStack.join(', ')}\n`;
  }

  if (config.otherRules) {
    genericBody += `\n## Additional General Rules\n`;
    genericBody += `${config.otherRules}\n`;
  }

  const platforms = config.platforms || [];
  const needsGlobal = config.location === 'global' || config.location === 'mix';
  const needsProject = config.location === 'project' || config.location === 'mix';
  const projectRoot = './my-project'; // Output to a standard repo directory for easy bash running

  // 1. Global / Default AGENTS.md
  if (needsGlobal) {
    files.push({
      path: `~/AGENTS.md`,
      content: `# Global Agent Instructions\n\n${genericBody.trim()}\n`
    });
  }

  // 2. Project Directory Stack
  if (needsProject) {
    // Standard AGENTS.md (read by Codex, Claude Code, Cursor, JetBrains, and many others)
    if (platforms.length > 0) {
      let projectBody = `# Repository Agent Context\n\n`;
      projectBody += genericBody.trim() + '\n';
      
      // Inject some specialized rules into project root AGENTS.md
      if (config.projectTypes.length > 0) {
        projectBody += `\n## Domain Specific Rules\n`;
      }
      if (config.projectTypes.includes('wp') && config.wpRules.length > 0) {
        projectBody += `\n### WordPress Rules\n`;
        config.wpRules.forEach(rule => projectBody += `- ${rule}\n`);
      }
      if (config.projectTypes.includes('ai') && config.aiRules.length > 0) {
        projectBody += `\n### AI/Agent Rules\n`;
        config.aiRules.forEach(rule => projectBody += `- ${rule}\n`);
      }
      
      files.push({
        path: `${projectRoot}/AGENTS.md`,
        content: projectBody.trim() + '\n'
      });
    }

    // Copilot Instructions Mirror
    if (platforms.includes('copilot')) {
      let copilotBody = `# GitHub Copilot Instructions\n\n`;
      copilotBody += `> Note: Copilot shares global rules with other agents.\n\n`;
      copilotBody += genericBody.trim() + '\n';
      
      files.push({
        path: `${projectRoot}/.github/copilot-instructions.md`,
        content: copilotBody.trim() + '\n'
      });
    }

    // Cursor Rules Mirror
    if (platforms.includes('cursor')) {
      let cursorBody = `# Cursor AI Instructions\n\n`;
      cursorBody += `> Note: Cursor shares global rules with other agents.\n\n`;
      cursorBody += genericBody.trim() + '\n';
      
      files.push({
        path: `${projectRoot}/.cursorrules`,
        content: cursorBody.trim() + '\n'
      });
    }

    // Windsurf Rules Mirror
    if (platforms.includes('windsurf')) {
      let windsurfBody = `# Windsurf AI Instructions\n\n`;
      windsurfBody += `> Note: Windsurf shares global rules with other agents.\n\n`;
      windsurfBody += genericBody.trim() + '\n';
      
      files.push({
        path: `${projectRoot}/.windsurfrules`,
        content: windsurfBody.trim() + '\n'
      });
    }

    // Aider Mirror
    if (platforms.includes('aider')) {
      let aiderBody = `# Aider / Cline Instructions\n\n`;
      aiderBody += `> Note: Aider shares global rules with other agents.\n\n`;
      aiderBody += genericBody.trim() + '\n';
      
      files.push({
        path: `${projectRoot}/.aider.conf.yml`,
        content: `read: [\".aider.conf.yml\"]\n\n# System prompt instructions\nmessage: |\n${aiderBody.split('\\n').map(line => '  ' + line).join('\\n')}\n`
      });
    }

    // Qodo Gen Mirror
    if (platforms.includes('qodo')) {
      let qodoBody = `# Qodo Gen Instructions\n\n`;
      qodoBody += `> Note: Qodo shares global rules with other agents.\n\n`;
      qodoBody += genericBody.trim() + '\n';
      
      files.push({
        path: `${projectRoot}/.qodo/instructions`,
        content: qodoBody.trim() + '\n'
      });
    }

    // Anti-Gravity / Gemini Mirror
    if (platforms.includes('antigravity')) {
      let geminiBody = `# Gemini / Anti-Gravity Instructions\n\n`;
      geminiBody += `> Note: Anti-Gravity shares global rules with other agents.\n\n`;
      geminiBody += genericBody.trim() + '\n';
      
      files.push({
        path: `${projectRoot}/GEMINI.md`,
        content: geminiBody.trim() + '\n'
      });
    }

    // OpenClaw Mirror (soul.md)
    if (platforms.includes('openclaw')) {
      let soulBody = `# OpenClaw Soul\n\n`;
      soulBody += `> Core persona and boundaries for the OpenClaw agent.\n\n`;
      soulBody += `You are an expert developer assistant operating within the OpenClaw framework.\n\n`;
      soulBody += genericBody.trim() + '\n';
      
      files.push({
        path: `${projectRoot}/.openclaw/soul.md`,
        content: soulBody.trim() + '\n'
      });
    }

    // Reusable Prompts/Macros for the Agent Toolbox
    if (config.projectTypes.includes('wp')) {
      let wpPrompt = `# WordPress Security & Code Review\n\n`;
      wpPrompt += `Run a security pass on the modified WordPress files. Specifically ensure:\n\n`;
      wpPrompt += `- All incoming data is sanitized using \`sanitize_text_field\`, etc.\n`;
      wpPrompt += `- All outputs are escaped using \`esc_html\`, \`esc_attr\`, etc.\n`;
      wpPrompt += `- Nonce verification is present on all form submissions and AJAX requests.\n`;
      wpPrompt += `- Appropriate capability checks (\`current_user_can\`) are applied to admin actions.\n`;
      
      files.push({
        path: `${projectRoot}/.github/prompts/wp-review.prompt.md`,
        content: wpPrompt.trim() + '\n'
      });
    }

    if (config.projectTypes.includes('ai')) {
      let aiPrompt = `# AI/Agent Hardening Checklist\n\n`;
      aiPrompt += `Review the current agent implementation code against these principles:\n\n`;
      aiPrompt += `- Are API keys safely injected via environment variables (never hardcoded)?\n`;
      aiPrompt += `- Are token limits actively managed or truncated?\n`;
      aiPrompt += `- Does the agent fail gracefully when the upstream provider times out or gives a 500 error?\n`;
      aiPrompt += `- Is context tracking appropriately isolated between user sessions?\n`;
      
      files.push({
        path: `${projectRoot}/.github/prompts/ai-hardening.prompt.md`,
        content: aiPrompt.trim() + '\n'
      });
    }
    
    if (config.projectTypes.includes('fullstack') || config.projectTypes.includes('client')) {
      let webPrompt = `# Frontend Component Checklist\n\n`;
      webPrompt += `Before completing this component, verify the following are fully handled:\n\n`;
      webPrompt += `- **Responsiveness:** Works cleanly on mobile, tablet, and desktop viewports.\n`;
      webPrompt += `- **Accessibility:** Includes aria-labels, proper heading hierarchy, and keyboard navigability.\n`;
      webPrompt += `- **State Management:** Loading and Error states are visibly handled in the UI.\n`;
      
      files.push({
        path: `${projectRoot}/.github/prompts/component-review.prompt.md`,
        content: webPrompt.trim() + '\n'
      });
    }

    if (config.projectTypes.includes('mobile')) {
      let mobilePrompt = `# Mobile Development Review\n\n`;
      mobilePrompt += `Before completing this feature, verify the following:\n\n`;
      mobilePrompt += `- **Platform UI:** Does it adhere to iOS/Android design guidelines?\n`;
      mobilePrompt += `- **Performance:** Are lists optimized and do animations run at 60fps?\n`;
      mobilePrompt += `- **State:** Is navigation state properly handled during background/foreground transitions?\n`;
      
      files.push({
        path: `${projectRoot}/.github/prompts/mobile-review.prompt.md`,
        content: mobilePrompt.trim() + '\n'
      });
    }

    if (config.projectTypes.includes('backend')) {
      let backendPrompt = `# Backend API Checklist\n\n`;
      backendPrompt += `When building or modifying API routes, ensure:\n\n`;
      backendPrompt += `- **Validation:** Input payloads are strictly validated using a schema library.\n`;
      backendPrompt += `- **Security:** Proper authentication and authorization checks are in place.\n`;
      backendPrompt += `- **Errors:** Meaningful error codes and safe error messages are returned (no stack traces).\n`;
      
      files.push({
        path: `${projectRoot}/.github/prompts/api-review.prompt.md`,
        content: backendPrompt.trim() + '\n'
      });
    }

    if (config.projectTypes.includes('data')) {
      let dataPrompt = `# Data Pipeline & ML Checklist\n\n`;
      dataPrompt += `Review the data logic against these rules:\n\n`;
      dataPrompt += `- **Data Leaks:** Ensure proper cross-validation separation.\n`;
      dataPrompt += `- **Reproducibility:** Random seeds are set where appropriate.\n`;
      dataPrompt += `- **Performance:** Prefer vectorized operations over loops where possible.\n`;
      
      files.push({
        path: `${projectRoot}/.github/prompts/data-review.prompt.md`,
        content: dataPrompt.trim() + '\n'
      });
    }
    
    if (config.projectTypes.includes('game')) {
       let gamePrompt = `# Game Dev Checklist\n\n`;
       gamePrompt += `Review the game logic before committing:\n\n`;
       gamePrompt += `- **Performance:** Limit memory allocations during the game loop (avoid garbage collection spikes).\n`;
       gamePrompt += `- **State:** Ensure game state is deterministically updated.\n`;
       gamePrompt += `- **Assets:** Check that textures and audio are properly preloaded and disposed.\n`;
       
       files.push({
         path: `${projectRoot}/.github/prompts/game-review.prompt.md`,
         content: gamePrompt.trim() + '\n'
       });
    }
  }

  // 3. Generate a bash script to rapidly deploy these files and handle Git
  let bashContent = `#!/bin/bash\n\n`;
  bashContent += `# This script will apply the agent configurations directly to your system.\n\n`;
  
  files.forEach(file => {
    bashContent += `echo "Creating config: ${file.path}..."\n`;
    bashContent += `mkdir -p "$(dirname "${file.path}")"\n`;
    bashContent += `cat << 'EOF' > ${file.path}\n`;
    bashContent += file.content;
    bashContent += `\nEOF\n\n`;
  });

  if (config.git && config.git.action !== 'none') {
    bashContent += `# Git Operations\n`;
    
    if (needsProject) {
      bashContent += `cd ${projectRoot} || exit\n`;
      
      if (config.git.action === 'init') {
        bashContent += `if [ ! -d .git ]; then git init; fi\n`;
      }
      
      if (config.git.commit) {
        files.filter(f => f.path.startsWith(projectRoot)).forEach(file => {
          // Add the file (strip the prefix so it is relative to the repo root)
          const relPath = file.path.replace(`${projectRoot}/`, '');
          bashContent += `git add ${relPath}\n`;
        });
        bashContent += `git commit -m "${config.git.commitMessage}"\n`;
      }
      
      if (config.git.push) {
        bashContent += `git push\n`;
      }
      bashContent += `cd -\n\n`;
    }
  }
  
  bashContent += `echo "✅ All configurations applied successfully!"\n`;

  // Always output the bash installer
  files.push({
    path: 'apply.sh',
    content: bashContent.trim() + '\n'
  });

  return files;
}
