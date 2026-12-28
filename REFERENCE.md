# Apple reference

### [Entitlements](https://hackdiffe.rent/knowledge/atlas-entitlements)

Look up a capability by its exact key. Check the recorded value types and any known holders before comparing it with an Android permission.

[entitlements.yaml](_data/entitlements.yaml)

### [IPSW archive](https://hackdiffe.rent/knowledge/atlas-ipsw)

Search a restore filename by product identifier, OS version or build. A recorded URL or checksum does not establish current signing status.

[ipsw.yaml](_data/ipsw.yaml)

### [Firmware components](https://hackdiffe.rent/knowledge/atlas-firmware)

Match a component abbreviation to its firmware type, then follow the format reference to interpret the container.

[firmware.yaml](_data/firmware.yaml)

### [IOKit class hierarchy](https://hackdiffe.rent/knowledge/atlas-iokit)

Start at a class and follow its recorded ancestors. Reverse links show classes that list this ancestor, including indirect descendants.

[ioreg.yaml](_data/ioreg.yaml)

### [MobileGestalt keys](https://hackdiffe.rent/knowledge/atlas-gestalt)

Find a capability by its readable or obfuscated key and inspect the recorded value type.

[mobile_gestalt.yaml](_data/mobile_gestalt.yaml)

### [Kernel extensions](https://hackdiffe.rent/knowledge/atlas-kexts)

Search bundle identifiers and UUIDs. A UUID identifies a recorded build of a component.

[kext.yaml](_data/kext.yaml)

### [Boot arguments](https://hackdiffe.rent/knowledge/atlas-boot)

Search the argument spelling, including any leading dash. Availability varies across kernel builds.

[boot_args.yaml](_data/boot_args.yaml)

### [NVRAM variables](https://hackdiffe.rent/knowledge/atlas-nvram)

Look up variable names and compare their recorded scopes. Keep the namespace with the variable when citing it.

[nvram.yaml](_data/nvram.yaml)

### [Apple services and protocols](https://hackdiffe.rent/knowledge/atlas-services)

Compare launchd service names with device services recorded by lockdownd. The source group identifies the naming context.

[services.yaml](_data/services.yaml) · [lockdownd.yaml](_data/lockdownd.yaml)

### [Mach-O and IMG4 formats](https://hackdiffe.rent/knowledge/atlas-formats)

Look up a segment, file type or four-character tag. Interpret it within the named format and property group.

[mach_o.yaml](_data/mach_o.yaml) · [img4.yaml](_data/img4.yaml)

### [Processors and registers](https://hackdiffe.rent/knowledge/atlas-processors)

Search chip IDs, architecture names and register identifiers. Blank fields mean the reference has no recorded value.

[cores.yaml](_data/cores.yaml) · [registers.yaml](_data/registers.yaml)

### [Apple glossary](https://hackdiffe.rent/knowledge/atlas-apple-terms)

Find a short form and follow references to related Apple terminology.

[terms.yaml](_data/terms.yaml)

### [Apple technical library](https://hackdiffe.rent/knowledge/atlas-apple-library)

Browse original technical notes by topic. Open the source for diagrams, code, credit and revision history.

[4CC.md](_docs/4CC.md) · [ASi_Boot.md](_docs/ASi_Boot.md) · [Baseband_Intel.md](_docs/Baseband_Intel.md) · [Baseband_Qualcomm.md](_docs/Baseband_Qualcomm.md) · [Binary_Tooling.md](_docs/Binary_Tooling.md) · [Bypassing-AMFI.md](_docs/Bypassing-AMFI.md) · [DFU_and_Update.md](_docs/DFU_and_Update.md) · [Data_Formats.md](_docs/Data_Formats.md) · [Devices.md](_docs/Devices.md) · [Dumping-iBoot.md](_docs/Dumping-iBoot.md) · [EALF.md](_docs/EALF.md) · [EFI.md](_docs/EFI.md) · [FDR.md](_docs/FDR.md) · [Factory_Firmware_Payloads.md](_docs/Factory_Firmware_Payloads.md) · [Firmwares-and-Keys.md](_docs/Firmwares-and-Keys.md) · [GIFTS.md](_docs/GIFTS.md) · [History-of-iOS-Mitigations.md](_docs/History-of-iOS-Mitigations.md) · [Human_Compatible.md](_docs/Human_Compatible.md) · [IOKit-RE.md](_docs/IOKit-RE.md) · [Internet_Recovery.md](_docs/Internet_Recovery.md) · [KDK.md](_docs/KDK.md) · [Kernel-Patch-Protection-(KPP).md](_docs/Kernel-Patch-Protection-%28KPP%29.md) · [Kernels.md](_docs/Kernels.md) · [M1_Boot_Policy.md](_docs/M1_Boot_Policy.md) · [M1_Security.md](_docs/M1_Security.md) · [Mach-O.md](_docs/Mach-O.md) · [MachO.md](_docs/MachO.md) · [Mach_and_BSD.md](_docs/Mach_and_BSD.md) · [Mobile_Assets.md](_docs/Mobile_Assets.md) · [NVRAM.md](_docs/NVRAM.md) · [PNG.md](_docs/PNG.md) · [Prototypes.md](_docs/Prototypes.md) · [RTKit.md](_docs/RTKit.md) · [SEP.md](_docs/SEP.md) · [SEP_memmap.md](_docs/SEP_memmap.md) · [T2.md](_docs/T2.md) · [UARP_and_FOTA.md](_docs/UARP_and_FOTA.md) · [USB_Modes.md](_docs/USB_Modes.md) · [WebKit-Exploitation.md](_docs/WebKit-Exploitation.md) · [Yonkers_Savage_FW.md](_docs/Yonkers_Savage_FW.md) · [ace.md](_docs/ace.md) · [factory_data.md](_docs/factory_data.md) · [iBoot-RE.md](_docs/iBoot-RE.md) · [plug_n_pwn.md](_docs/plug_n_pwn.md) · [rootkit_made_in_cupertino.md](_docs/rootkit_made_in_cupertino.md) · [t2_reporting.md](_docs/t2_reporting.md) · [vmapple.md](_docs/vmapple.md) · [apple-device-identifiers.md](articles/apple-device-identifiers.md)

## Updating the published reference

Correct the original file by pull request. After review, update the source revision and date in [reference.json](reference.json) and promote the manifest revision in the website build. Keep page IDs stable for citations.
