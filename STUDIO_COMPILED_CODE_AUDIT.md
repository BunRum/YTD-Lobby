# Studio Compiled Code Audit

**Date:** 2026-09-23  
**Scope:** Read-only comparison of local compiled Luau with the connected Roblox Studio place. No source code, compiled output, packages, or Studio instances were changed.

## Finding

The Studio place contains one important change that is not present in local compiled output:

| Local compiled file | Studio instance | Result |
| --- | --- | --- |
| `out/server/networkHandlers.server.luau` | `ServerScriptService/TS/networkHandlers` | **Different** |

All other checked compiled scripts match their corresponding Studio scripts exactly.

## Studio-only `networkHandlers` behavior

Studio adds a `LobbyRemotes.Server:Get("PlayRequest")` handler that:

1. Receives a player, act, and stage.
2. Creates `TeleportOptions` with `ShouldReserveServer = true`.
3. Stores the selected `Stage` and `Act` as teleport data.
4. Teleports the player to place ID `73910949398350`.

Studio also imports `MemoryStoreService` and `TeleportService`. The MemoryStore implementation is commented out; the active reserved-server teleport code is not.

This behavior is absent from local `out/server/networkHandlers.server.luau`. Rebuilding and syncing this checkout without first bringing this behavior into source would remove the Play/teleport flow from Studio.

## Exact compiled-output comparison

Every local `out/**/*.luau` file was read and compared to its mapped Studio instance:

- **74 files checked**
- **73 exact matches**
- **1 mismatch:** `out/server/networkHandlers.server.luau`

This includes compiled server, shared, client, and specs output mapped by `default.project.json`.

## Include and package checks

| Area | Result |
| --- | --- |
| `include/Promise.lua` | Exact match with Studio `rbxts_include/Promise` |
| `include/RuntimeLib.lua` | Exact match with Studio `rbxts_include/RuntimeLib` |
| `node_modules/@yuri/universal/out` | Exact Studio match |
| `node_modules/@yuri/zircon/out` | Exact Studio match |
| `universal/ImageAssets/Images.luau` | Exact Studio match |

The `@yuri` package comparison covered **108 compiled LuaU files**, all exact matches. Its embedded `Assets/TitleBillboard.rbxm` contains a UI label-sizing script; it is an asset-contained script, not compiled package output, and is unrelated to the teleport flow.

## Conclusion

The only verified divergence between the local compiled output and the Studio place is the Studio-only `PlayRequest` reserved-server teleport implementation in `networkHandlers`. It is functionally significant and should be preserved before any rebuild/sync that overwrites Studio's mapped `TS` tree.
