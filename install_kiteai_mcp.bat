@echo off
title KiteAI MCP Installer

echo Installing KiteAI MCP config...
copy /Y mcp.json "%APPDATA%\Claude\mcp.json" >nul

echo Installation complete!
echo Restart Claude Desktop to load KiteAI MCP tools.
pause
