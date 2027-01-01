"""Exercise the Codex App Server protocol without opening a model turn."""

import json
import subprocess
import tempfile
import threading
import queue
import os


def main() -> None:
    with tempfile.TemporaryDirectory(prefix="sleepover-codex-probe-") as root:
        environment = os.environ.copy()
        environment["CODEX_HOME"] = root
        environment["CODEX_LOG_DIR"] = root
        server = subprocess.Popen(
            ["codex", "app-server", "--stdio"],
            stdin=subprocess.PIPE,
            stdout=subprocess.PIPE,
            stderr=subprocess.DEVNULL,
            text=True,
            encoding="utf-8",
            env=environment,
        )
        messages: queue.Queue[str] = queue.Queue()
        assert server.stdin is not None and server.stdout is not None

        def receive() -> None:
            for line in server.stdout:
                messages.put(line)

        threading.Thread(target=receive, daemon=True).start()
        try:
            request = {
                "id": 1,
                "method": "initialize",
                "params": {
                    "clientInfo": {
                        "name": "sleepover",
                        "title": "Sleepover",
                        "version": "0.1.0",
                    }
                },
            }
            server.stdin.write(json.dumps(request) + "\n")
            server.stdin.flush()
            while True:
                message = json.loads(messages.get(timeout=20))
                if message.get("id") == 1:
                    assert "result" in message, message
                    print("Codex initialize: OK")
                    break
            server.stdin.write(json.dumps({"method": "initialized"}) + "\n")
            server.stdin.flush()
            server.stdin.write(json.dumps({
                "id": 2,
                "method": "thread/start",
                "params": {"sandbox": "read-only", "approvalPolicy": "on-request"},
            }) + "\n")
            server.stdin.flush()
            while True:
                message = json.loads(messages.get(timeout=20))
                if message.get("id") == 2:
                    assert message.get("result", {}).get("thread", {}).get("id"), message
                    print("Codex thread/start: OK")
                    break
        finally:
            server.stdin.close()
            server.terminate()
            server.wait(timeout=10)


if __name__ == "__main__":
    main()
