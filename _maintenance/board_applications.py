#!/usr/bin/env python3
"""Set board recruitment status before deploying this static website."""
import argparse
from pathlib import Path
import re
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('status', choices=['open', 'closed'])
args = parser.parse_args()
root = Path(__file__).resolve().parent.parent
page = root / 'applications.html'
text = page.read_text(encoding='utf-8')
section = (root / '_maintenance' / ('board-' + args.status + '.txt')).read_text(encoding='utf-8')
text, count = re.subn(r'(?<=<!-- BOARD_APPLICATIONS_START -->).*?(?=<!-- BOARD_APPLICATIONS_END -->)', lambda _: section, text, flags=re.S)
if count != 1:
    raise SystemExit('Expected one board application section. No changes saved.')
label = 'Applications open · Apply now →' if args.status == 'open' else 'Applications closed · View details →'
text, count = re.subn(r'(?<=<!-- BOARD_STATUS_START -->).*?(?=<!-- BOARD_STATUS_END -->)', lambda _: label, text, flags=re.S)
if count != 1:
    raise SystemExit('Expected one board application status. No changes saved.')
page.write_text(text, encoding='utf-8')
print('Board applications are ' + args.status + '. Redeploy the website folder to apply this change.')
