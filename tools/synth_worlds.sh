#!/bin/bash
# Voices for the Moon and deep space (124 lines), run in Azure Cloud Shell after pasting the lines to ~/w.json.
# Same Speech resource, same voices and settings as synth.sh; output: ~/tlf-voicesw.zip
curl -sL "https://raw.githubusercontent.com/0marsshahata/the-last-footprint/main/tools/synth.sh" -o ~/synth.sh
sed -i 's#^curl -sL.*#cp ~/w.json ~/tlf-voices/lines.json#; s#tlf-voices#tlf-voicesw#g' ~/synth.sh
bash ~/synth.sh
