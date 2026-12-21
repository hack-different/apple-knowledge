# AppleDB, Apple Knowledge and the cost of keeping two board lists

Look up the second-generation iPhone SE in [AppleDB](https://github.com/littlebyteorg/appledb/blob/db5361fd740434c1f8607f48de5067ffd52f2278/deviceFiles/iPhone/iPhone12,8.json) and you’ll find the board `D79AP` alongside the release date, colors and model numbers. Open [our device tree](https://github.com/hack-different/apple-knowledge/blob/d4ae0dd9cc167c485ba8c7a6a255763dd00f6e7c/_data/devices/iPhone12,8.yaml#L16-L19) and you’ll find that same board beside the product identifier `iPhone12,8` in the firmware’s compatibility list.

Those two views serve different readers. What’s the point of maintaining the same mapping by hand twice? When the lists disagree, a reader needs to know where the value came from and where to send a correction.

## What AppleDB took from our data

On August 10, 2022, AppleDB [added a chip generator](https://github.com/littlebyteorg/appledb/commit/86434fcd7a956f600ff32fd1aa0319c2a20254b2). It called `getData('cores')` from Hack Different’s `apple-data` package, walked the boards for each chip and used each product identifier as a key for its board name. The [later version of the generator](https://github.com/littlebyteorg/appledb/blob/858a5a84582d4aa2641051d5b56d1b0d2825bd42/tasks/generate_chip_data.js) shows exactly how it assembled the chip JSON. It carried over revisions and SecureROM details too. It had no field for the source or its revision.

There’s a limit to what that code tells us. It wrote chip files. AppleDB’s [iPhone SE record already contained D79AP on March 30, 2022](https://github.com/littlebyteorg/appledb/blob/533cd986800c972e88775b0595f6c2806fdeae6f/deviceFiles/iPhone/iPhone12,8.json), months before the generator appeared. Matching values alone can’t tell us who copied a particular entry.

## Where the credits went

Rick Mark [added two lines to AppleDB’s README](https://github.com/littlebyteorg/appledb/commit/f51dc4ae1e57ea026987cec12a761b2383bc13ff) on August 4, 2022. They credit both this repository and the Node package. On March 2, 2025, AppleDB [removed the generator and the package dependency](https://github.com/littlebyteorg/appledb/commit/411f7258acb3f12b99f2d3ededee6ee1e4d8472c) while cleaning up unused code. The same commit edited the README and left those credit lines intact.

Both lines [remain in the README](https://github.com/littlebyteorg/appledb/blob/db5361fd740434c1f8607f48de5067ffd52f2278/README.md#L97-L104). The [website credits](https://appledb.dev/credits.html) also list Hack Different. But if you start with [the exported iPhone SE JSON](https://github.com/littlebyteorg/appledb/blob/3d6ec3d7c0cbb9310376da3e4b08f6c27d891c5b/device/iPhone12,8.json), there’s no trail from the board value back to the evidence for it. Even a reader who finds the README can’t tell which fields came from us.

## What we found when we compared the lists

We took each distinct iPhone `product_id` and `board_name` pair in [our cores file](https://github.com/hack-different/apple-knowledge/blob/d4ae0dd9cc167c485ba8c7a6a255763dd00f6e7c/_data/cores.yaml) and looked for the same `identifier` and `board` in [AppleDB’s iPhone files](https://github.com/littlebyteorg/appledb/tree/db5361fd740434c1f8607f48de5067ffd52f2278/deviceFiles/iPhone). Of our 56 pairs, 53 matched exactly. The other three were more useful.

- For [iPhone3,2](https://github.com/littlebyteorg/appledb/blob/db5361fd740434c1f8607f48de5067ffd52f2278/deviceFiles/iPhone/iPhone3,2.json), we wrote `N90BAP` and AppleDB wrote `N90bAP`. A case-sensitive lookup will miss that match.
- We listed `iPhone15,2` and `iPhone15,3` [under the iPhone 14 Pro models](https://github.com/hack-different/apple-knowledge/blob/d4ae0dd9cc167c485ba8c7a6a255763dd00f6e7c/_data/cores.yaml#L1651-L1657), then [used them again for the iPhone 15 Pro models](https://github.com/hack-different/apple-knowledge/blob/d4ae0dd9cc167c485ba8c7a6a255763dd00f6e7c/_data/cores.yaml#L1688-L1694). AppleDB pairs `D83AP` with [iPhone16,1](https://github.com/littlebyteorg/appledb/blob/db5361fd740434c1f8607f48de5067ffd52f2278/deviceFiles/iPhone/iPhone16,1.json) and `D84AP` with [iPhone16,2](https://github.com/littlebyteorg/appledb/blob/db5361fd740434c1f8607f48de5067ffd52f2278/deviceFiles/iPhone/iPhone16,2.json).

That second discrepancy is ours to investigate. An independent check caught something a straight copy would have preserved.

Our request to AppleDB, and a practice we should follow ourselves, is simple. When importing a mapping, keep the upstream link and revision with the exported data. When an independent check turns up a discrepancy, send the evidence upstream. That way the next person who looks up `D83AP` can follow the correction instead of repeating the investigation.
