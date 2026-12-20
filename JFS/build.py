"""Reproduce the IPS from scratch. Optional input is a decompressed .code, never a ROM."""
import hashlib, sys
from pathlib import Path
source = Path(sys.argv[1]).read_bytes() if len(sys.argv)==2 else None
patch = bytearray(b"PATCH")
for offset in (0x1F8DC, 0x1FBBC):
    if source is not None and source[offset:offset+4] != bytes.fromhex("011ca0e3"):
        raise SystemExit(f"Unsupported instruction at {offset:#x}")
    patch.extend(offset.to_bytes(3, "big") + bytes.fromhex("0004 411fa0e3"))
patch.extend(b"EOF")
sha = hashlib.sha256(patch).hexdigest()
if sha != "780eca7bff5bb045a3207ec0fa8e79f6e08816903973bdef47424bf213774939":
    raise SystemExit("Unexpected patch")
path = Path(__file__).with_name("code.ips")
if path.exists():
    if path.read_bytes()!=patch: raise SystemExit("Existing IPS differs. No files changed.")
else:
    with path.open("xb") as out: out.write(patch)
print(sha, "code.ips")
