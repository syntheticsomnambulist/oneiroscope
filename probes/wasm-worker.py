"""Verify the restricted Wasm worker using a Blood-compiled module."""

import base64
import json
import pathlib
import subprocess

root = pathlib.Path(__file__).resolve().parent.parent
module = base64.b64encode((root / "probes/wasm/dream_probe.wasm").read_bytes()).decode()


def invoke(grants: list[str]) -> tuple[int, dict]:
    request = {"module": module, "grants": grants, "records": [{"id": "one"}, {"id": "two"}]}
    result = subprocess.run(
        ["node", str(root / "runtime/worker.js")],
        input=json.dumps(request), text=True, capture_output=True, timeout=5,
    )
    return result.returncode, json.loads(result.stdout)


code, response = invoke(["records.read"])
assert code == 0 and response == {"ok": True, "value": 2}, response
code, response = invoke([])
assert code != 0 and response["ok"] is False and "Missing records.read" in response["error"], response
print("WebAssembly allowed call and denied capability: OK")
