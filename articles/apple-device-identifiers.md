# Reading an Apple device tree

A model identifier and a board identifier answer different questions. Try searching for `iPhone12,8` in the [device catalog](https://hackdiffe.rent/knowledge.html?q=iPhone12%2C8). The model selects a file in Apple Knowledge. Inside that file, the first entry in the root compatibility list is `D79AP`.

## Check the record

Open [the source YAML](https://github.com/hack-different/apple-knowledge/blob/main/_data/devices/iPhone12,8.yaml). Compare the top-level model with the entries under `device_tree.compatible`. The list also includes the broader family, `AppleARM`. That family alone cannot identify a particular board.

When sharing a finding, include the model and the board identifier together so another reader can locate the same record.
