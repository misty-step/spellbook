---
name: google-colab-cli
description: "Run notebooks on headless Google Colab GPUs for fine-tuning, evals or GPU renders. Not for: benchmark design or local rendering."
metadata:
  category: method
  bucket: tool-and-primitive-pointers
---

# Headless Google Colab GPUs for fine-tuning, evals and renders
- Install with `uv tool install google-colab-cli`. Run a script with `colab run --gpu L4 job.py` or substitute `A100`.
- For notebooks, use `colab new -s job --gpu L4`, then `colab exec -s job -f notebook.ipynb`. Finish with `colab stop -s job`.
- Colab MCP endpoint `https://colaboratory.googleapis.com/mcp`
