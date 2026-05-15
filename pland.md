# nodejs multi-agent ai
- agents class for extendrd to multi agent
- tools & global-tools (eg:fileSystem,webSearch,createTool,createAgent,execute)
- sandbox folder
- blackboard.md for agents talks & job-manage
- agent-memory system
- main-agent(orchrestor) streaming chunk (support cmd,web-ui,telegram,line)
- sub-agent Queue & Job (Asynchronous) -> worker bg-process -> websocket responst resault or progress

# Architecture
 - Orchestrator (index.js) handles user input, streams chunks via WebSocket
 - Orchestrator can create agent & set to bg-task(job queue)
 - Sub-agents are dispatched through workers/worker.js job queue
 - Tools are modular; new ones can be created dynamically at runtime
 - Memory persists per-agent in memory/ JSON files
 - Blackboard is a shared markdown file agents can read/write via fileSystem tool

# code-style
- simple minimal reuse modular

# stack tech
- share host
- nodejs
- openRouter-API

