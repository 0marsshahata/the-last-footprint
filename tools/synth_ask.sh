#!/bin/bash
# Voices for Ask SOL (20 answers × Arabic and English = 40 lines), run in Azure Cloud Shell:
#   curl -sL https://raw.githubusercontent.com/0marsshahata/the-last-footprint/main/tools/synth_ask.sh | bash
# Same Speech resource, voice and settings as synth.sh; output: ~/tlf-voicesa.zip
curl -sL "https://raw.githubusercontent.com/0marsshahata/the-last-footprint/main/tools/synth.sh" -o ~/synth.sh
sed -i 's#tools/voice_lines.json#tools/voice_lines_ask.json#; s#tlf-voices#tlf-voicesa#g' ~/synth.sh
bash ~/synth.sh
