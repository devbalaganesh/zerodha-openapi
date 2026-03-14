#!/bin/bash

echo "Installing KiteAI MCP configuration..."
mkdir -p ~/.config/Claude
cp mcp.json ~/.config/Claude/mcp.json

echo "Installation complete!"
echo "Please restart Claude Desktop."
