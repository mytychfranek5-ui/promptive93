export interface RobloxFormData {
  // Step 1: Game Identity
  gameName: string;
  genre: string;
  description: string;
  coreObjective: string;
  uniqueFeature: string;

  // Step 2: Story & World
  worldName: string;
  lore: string;
  storyArc: string;
  factions: string;
  characters: string;

  // Step 3: Gameplay Mechanics
  coreLoop: string;
  abilities: string;
  progression: string;
  gameModes: string[];
  mechanics: string[];
  winCondition: string;
  sessionLength: string;

  // Step 4: Audience & Multiplayer
  ageGroup: string;
  experienceLevel: string;
  maxPlayers: string;
  multiplayerType: string;
  inspirations: string;

  // Step 5: Monetization
  currencyName: string;
  developerProducts: string;
  gamePasses: string;
  freeVsPremium: string;
  premiumPerks: string;

  // Step 6: GUI & Visual Design
  uiStyle: string;
  colorTheme: string;
  hudElements: string[];
  menuDesign: string;
  specialUIFeatures: string;

  // Step 7: Map & World Design
  mapSize: string;
  primarySetting: string;
  artStyle: string;
  keyLocations: string;
  weatherFeatures: string[];
  environmentalFeatures: string;
  atmosphere: string;

  // Step 8: Technical
  mobileSupport: string;
  antiCheat: string;
  performancePriority: string;
  robloxServices: string[];
  developerNotes: string;
}

export const INITIAL_ROBLOX_FORM: RobloxFormData = {
  gameName: "",
  genre: "",
  description: "",
  coreObjective: "",
  uniqueFeature: "",
  worldName: "",
  lore: "",
  storyArc: "",
  factions: "",
  characters: "",
  coreLoop: "",
  abilities: "",
  progression: "",
  gameModes: [],
  mechanics: [],
  winCondition: "",
  sessionLength: "",
  ageGroup: "",
  experienceLevel: "",
  maxPlayers: "",
  multiplayerType: "",
  inspirations: "",
  currencyName: "",
  developerProducts: "",
  gamePasses: "",
  freeVsPremium: "",
  premiumPerks: "",
  uiStyle: "",
  colorTheme: "",
  hudElements: [],
  menuDesign: "",
  specialUIFeatures: "",
  mapSize: "",
  primarySetting: "",
  artStyle: "",
  keyLocations: "",
  weatherFeatures: [],
  environmentalFeatures: "",
  atmosphere: "",
  mobileSupport: "",
  antiCheat: "",
  performancePriority: "",
  robloxServices: [],
  developerNotes: "",
};

function line(s = "") {
  return s;
}

export function generateRobloxPrompt(d: RobloxFormData): string {
  const currency = d.currencyName || "Coins";
  const name = d.gameName || "MyGame";
  const safeName = name.replace(/\s+/g, "_");

  const sections: string[] = [];
  const push = (...lines: string[]) => sections.push(...lines);

  // ── Header ──────────────────────────────────────────────────────────────────
  push(
    `# 🎮 ROBLOX STUDIO GAME DEVELOPMENT PROMPT — ${name.toUpperCase()}`,
    ``,
    `You are a **senior Roblox game developer** and **Luau expert** with 5+ years shipping top-100 experiences. Build a complete, production-ready Roblox game called **${name}** in Roblox Studio based on the full specifications below. Assume the target is a **hit-quality game** — front-page ready, monetized, and retention-optimized.`,
    ``,
    `**Codebase conventions — follow strictly (no exceptions):**`,
    `- \`--!strict\` at the top of every ModuleScript and Script (Luau strict mode)`,
    `- Use \`type\` and \`export type\` for all data shapes — never use \`any\` unless casting through \`(x :: any)\``,
    `- \`game:GetService("ServiceName")\` at the top of every file — never index services via \`game.ServiceName\``,
    `- \`WaitForChild\` for anything created at runtime; \`FindFirstChild\` when absence is expected; direct dot-access only for compile-time-known children`,
    `- Server / Client separation is **absolute** — server owns state, client owns input & rendering`,
    `- Validate EVERY RemoteEvent/RemoteFunction input server-side (\`type()\`, range checks, ownership checks) — treat the client as hostile`,
    `- Wrap every \`DataStoreService\`, \`MarketplaceService\`, \`HttpService\`, \`MessagingService\` call in \`pcall()\`; retry with exponential backoff on failure`,
    `- Prefer \`UpdateAsync\` over \`SetAsync\` for DataStore writes (concurrent-safe)`,
    `- Use \`TweenService:Create()\` with typed \`TweenInfo.new()\` for all animations — no \`while wait() do\` loops for movement`,
    `- \`BindableEvent\` for intra-script communication; \`RemoteEvent\` ONLY for cross-boundary (server↔client)`,
    `- Use \`ContextActionService:BindAction()\` for input — never raw \`UserInputService.InputBegan\` for gameplay actions (breaks on mobile/gamepad)`,
    `- Use \`Attributes\` (\`instance:SetAttribute("Key", value)\`) for typed metadata on Instances — never StringValue/IntValue children`,
    `- Use \`CollectionService:AddTag("Tag", instance)\` for grouping entities — never folder traversal loops`,
    `- \`ReplicatedFirst\` for loading screen assets that must appear before client-replication starts`,
    `- Mobile-first UI: minimum 44×44 px tap targets, \`UICorner\`, \`UIPadding\`, \`UIListLayout\`/\`UIGridLayout\` (never manual \`Position\` math)`,
    `- Character rig: **R15** (unless otherwise specified) — R6 is legacy`,
    `- All sounds use \`SoundService\` with \`RollOffMode = Enum.RollOffMode.InverseTapered\`, set \`RollOffMinDistance\` and \`RollOffMaxDistance\``,
    `- Physics: use \`PhysicsService:RegisterCollisionGroup()\` for player/NPC/projectile groups — never CanCollide toggling`,
    ``,
    `**Architecture pattern:** Server-authoritative with client-side prediction. All state lives on the server; the client renders and predicts input for responsiveness, then reconciles on server confirmation.`,
    ``,
    `**Recommended framework (optional, professional codebase):**`,
    `- **Knit** (sleitnick/Knit) or **Matter** ECS for game architecture`,
    `- **Wally** for package management (\`wally.toml\`) + **Rojo** for VSCode sync`,
    `- **StyLua** for formatting, **Selene** for linting`,
    `- If not using a framework, follow the manual structure below strictly`,
    ``,
  );

  // ── Overview ─────────────────────────────────────────────────────────────────
  push(
    `## 📋 GAME OVERVIEW`,
    ``,
    `| Field | Value |`,
    `|-------|-------|`,
    `| **Game Name** | ${name} |`,
    `| **Genre** | ${d.genre || "—"} |`,
    `| **Target Audience** | ${d.ageGroup || "All ages"} — ${d.experienceLevel || "Casual"} players |`,
    `| **Max Players / Server** | ${d.maxPlayers || "20"} |`,
    `| **Multiplayer Type** | ${d.multiplayerType || "Mixed"} |`,
    `| **Session Length** | ${d.sessionLength || "15-30 minutes"} |`,
    ``,
  );

  if (d.description) push(`**Description:**`, d.description, ``);
  if (d.coreObjective) push(`**Core Objective:** ${d.coreObjective}`, ``);
  if (d.uniqueFeature) push(`**Unique Selling Point:** ${d.uniqueFeature}`, ``);
  if (d.inspirations) push(`**Inspired By:** ${d.inspirations}`, ``);

  // ── Story & World ─────────────────────────────────────────────────────────────
  if (d.worldName || d.lore || d.storyArc || d.factions || d.characters) {
    push(`## 🌍 STORY & WORLD`, ``);
    if (d.worldName) push(`**World / Universe:** ${d.worldName}`, ``);
    if (d.lore) push(`**Lore & Backstory:**`, d.lore, ``);
    if (d.storyArc) push(`**Main Story Arc:**`, d.storyArc, ``);
    if (d.factions) push(`**Factions / Teams:**`, d.factions, ``);
    if (d.characters) push(`**Key Characters & NPCs:**`, d.characters, ``);
  }

  // ── Project Structure ─────────────────────────────────────────────────────────
  push(
    `## 📁 PROJECT STRUCTURE`,
    ``,
    `Create the following folder/script structure in Roblox Studio Explorer:`,
    ``,
    "```",
    `${safeName}/`,
    `├── ServerScriptService/`,
    `│   ├── GameServer.server.luau          -- Main server loop, player join/leave`,
    `│   ├── DataManager.server.luau         -- DataStore save/load + auto-save every 60s`,
    `│   ├── MonetizationService.server.luau -- Developer Products & Game Pass handling`,
    ...(d.characters || d.mechanics.includes("Quests/Missions")
      ? [`│   ├── NPCSystem.server.luau           -- NPC AI, pathfinding, dialogue`]
      : []),
    ...(d.gameModes.length > 0
      ? [`│   ├── RoundSystem.server.luau          -- Round/match lifecycle`]
      : []),
    `│   └── Modules/`,
    `│       ├── PlayerData.luau             -- Default data schema + helper functions`,
    `│       ├── GameConfig.luau             -- All constants (IDs, prices, limits)`,
    ...(d.mechanics.includes("Inventory")
      ? [`│       ├── InventorySystem.luau         -- Item management & validation`]
      : []),
    ...(d.mechanics.includes("Crafting")
      ? [`│       ├── CraftingSystem.luau          -- Recipe definitions & crafting logic`]
      : []),
    ...(d.mechanics.includes("Trading")
      ? [`│       ├── TradingSystem.luau           -- P2P trade offer/accept flow`]
      : []),
    ...(d.mechanics.includes("Pets")
      ? [`│       ├── PetSystem.luau               -- Pet spawning, following, stat buffs`]
      : []),
    ...(d.mechanics.includes("Quests/Missions")
      ? [`│       ├── QuestSystem.luau             -- Quest definitions, progress tracking`]
      : []),
    ...(d.mechanics.includes("Leaderboards")
      ? [`│       ├── LeaderboardSystem.luau       -- OrderedDataStore leaderboard`]
      : []),
    `│       └── Utils.luau                  -- Shared utility functions`,
    `│`,
    `├── StarterPlayerScripts/`,
    `│   ├── GameClient.client.luau          -- Client game logic & input`,
    `│   ├── UIManager.client.luau           -- All HUD and UI controllers`,
    `│   └── Modules/`,
    `│       ├── HUDController.luau          -- Health/XP/currency bars`,
    ...(d.mechanics.includes("Inventory")
      ? [`│       ├── InventoryUI.luau             -- Client inventory screen`]
      : []),
    ...(d.mechanics.includes("Quests/Missions")
      ? [`│       ├── QuestUI.luau                -- Quest tracker overlay`]
      : []),
    ...(d.mechanics.includes("Shop")
      ? [`│       ├── ShopUI.luau                 -- Shop browsing & purchase UI`]
      : []),
    `│       ├── EffectsManager.luau         -- Client VFX, sounds, screen effects`,
    `│       └── InputHandler.luau           -- Keyboard/touch/gamepad input mapping`,
    `│`,
    `├── ReplicatedStorage/`,
    `│   ├── RemoteEvents/                   -- All server↔client events`,
    `│   ├── RemoteFunctions/                -- Async data requests`,
    `│   ├── Assets/                         -- Shared sounds, particle presets`,
    `│   └── Modules/`,
    `│       ├── Types.luau                  -- Shared type definitions`,
    `│       └── Constants.luau              -- Public constants (no IDs here)`,
    `│`,
    `├── StarterGui/`,
    `│   ├── LoadingScreen  (ScreenGui)      -- Show while data loads`,
    `│   ├── HUD            (ScreenGui, ResetOnSpawn=false)`,
    `│   ├── MainMenu       (ScreenGui)      -- Respawn / start screen`,
    `│   ├── ShopGui        (ScreenGui)`,
    ...(d.mechanics.includes("Inventory") ? [`│   ├── InventoryGui   (ScreenGui)`] : []),
    ...(d.mechanics.includes("Quests/Missions") ? [`│   ├── QuestGui       (ScreenGui)`] : []),
    ...(d.mechanics.includes("Leaderboards")
      ? [`│   └── LeaderboardGui (ScreenGui)`]
      : [`│   └── SettingsGui    (ScreenGui)`]),
    `│`,
    `└── Workspace/`,
    `    ├── Map/ (Folder)`,
    `    │   ├── SpawnArea/`,
    ...(d.keyLocations || "")
      .split("\n")
      .filter(Boolean)
      .slice(0, 6)
      .map((loc) => {
        const areaName = loc
          .split(":")[0]
          .trim()
          .replace(/[^a-zA-Z0-9 ]/g, "")
          .replace(/\s+/g, "");
        return `    │   ├── ${areaName || "Area"}/`;
      }),
    `    ├── NPCs/ (Folder)`,
    `    └── VFX/  (Folder)`,
    "```",
    ``,
  );

  // ── DataStore Schema ──────────────────────────────────────────────────────────
  push(
    `## 💾 DATASTORE SCHEMA`,
    ``,
    `Use \`DataStoreService\` with key \`"user_" .. player.UserId\`. Auto-save every 60 s and save on \`PlayerRemoving\`. Always merge new fields with defaults so old saves don't break.`,
    ``,
    "```luau",
    `--!strict`,
    `-- DataManager.server.luau`,
    `local DataStoreService = game:GetService("DataStoreService")`,
    `local PlayerDataStore  = DataStoreService:GetDataStore("PlayerData_v1")`,
    ``,
    `export type PlayerData = {`,
    `    -- Progression`,
    `    Level:          number,`,
    `    XP:             number,`,
    `    XPToNextLevel:  number,`,
    ``,
    `    -- Economy`,
    `    ${currency}: number,`,
    ...(d.gamePasses
      ? d.gamePasses
          .split("\n")
          .filter(Boolean)
          .slice(0, 6)
          .map((p) => {
            const passKey = p
              .split(":")[0]
              .trim()
              .replace(/[^a-zA-Z0-9]/g, "");
            return `    Has${passKey}: boolean,`;
          })
      : []),
    ...(d.mechanics.includes("Inventory")
      ? [`    Inventory:      {[string]: number},`, `    Equipped:       {[string]: string},`]
      : []),
    ...(d.mechanics.includes("Pets")
      ? [`    Pets:           {[string]: boolean},`, `    EquippedPet:    string?,`]
      : []),
    ...(d.mechanics.includes("Quests/Missions")
      ? [
          `    CompletedQuests: {[string]: boolean},`,
          `    ActiveQuest:    string?,`,
          `    QuestProgress:  {[string]: number},`,
        ]
      : []),
    ``,
    `    -- Meta`,
    `    TotalTimePlayed: number,`,
    `    JoinCount:       number,`,
    `}`,
    ``,
    `local DEFAULT_DATA: PlayerData = {`,
    `    Level = 1, XP = 0, XPToNextLevel = 100,`,
    `    ${currency} = 0,`,
    ...(d.gamePasses
      ? d.gamePasses
          .split("\n")
          .filter(Boolean)
          .slice(0, 6)
          .map((p) => {
            const passKey = p
              .split(":")[0]
              .trim()
              .replace(/[^a-zA-Z0-9]/g, "");
            return `    Has${passKey} = false,`;
          })
      : []),
    ...(d.mechanics.includes("Inventory") ? [`    Inventory = {}, Equipped = {},`] : []),
    ...(d.mechanics.includes("Pets") ? [`    Pets = {}, EquippedPet = nil,`] : []),
    ...(d.mechanics.includes("Quests/Missions")
      ? [`    CompletedQuests = {}, ActiveQuest = nil, QuestProgress = {},`]
      : []),
    `    TotalTimePlayed = 0, JoinCount = 0,`,
    `}`,
    ``,
    `local function LoadData(player: Player): PlayerData`,
    `    local ok, data = pcall(function()`,
    `        return PlayerDataStore:GetAsync("user_" .. player.UserId)`,
    `    end)`,
    `    local result: PlayerData = if ok and data then data else table.clone(DEFAULT_DATA)`,
    `    -- Forward-fill any keys added after initial release`,
    `    for key, value in DEFAULT_DATA do`,
    `        if (result :: any)[key] == nil then (result :: any)[key] = value end`,
    `    end`,
    `    return result`,
    `end`,
    ``,
    `local function SaveData(player: Player, data: PlayerData)`,
    `    local ok, err = pcall(function()`,
    `        PlayerDataStore:SetAsync("user_" .. player.UserId, data)`,
    `    end)`,
    `    if not ok then warn("DataStore save failed for " .. player.Name .. ": " .. tostring(err)) end`,
    `end`,
    "```",
    ``,
  );

  // ── RemoteEvents ──────────────────────────────────────────────────────────────
  push(
    `## 🔗 REMOTE EVENTS & FUNCTIONS`,
    ``,
    `Create all of these under \`ReplicatedStorage\` before any scripts run:`,
    ``,
    `**RemoteEvents** (create as \`RemoteEvent\` instances):`,
    `| Name | Direction | Purpose |`,
    `|------|-----------|---------|`,
    `| UpdateHUD | Server → Client | Sync health, XP, currency to HUD every state change |`,
    `| PlayerDied | Server → Client | Trigger death screen and respawn timer |`,
    `| ShowNotification | Server → Client | Toast notification (type, message) |`,
    `| GameStateChanged | Server → Client | Round started / ended / waiting |`,
    ...(d.mechanics.includes("Inventory")
      ? [
          `| UpdateInventory | Server → Client | Full inventory refresh after change |`,
          `| EquipItem | Client → Server | Request to equip an item (validate server-side) |`,
          `| DropItem | Client → Server | Drop item (validate ownership server-side) |`,
        ]
      : []),
    ...(d.mechanics.includes("Shop")
      ? [
          `| OpenShop | Server → Client | Open shop UI |`,
          `| PurchaseItem | Client → Server | Buy shop item (validate currency server-side) |`,
          `| PurchaseResponse | Server → Client | { success: boolean, reason?: string } |`,
        ]
      : []),
    ...(d.mechanics.includes("Quests/Missions")
      ? [
          `| QuestUpdate | Server → Client | Quest progress changed |`,
          `| QuestComplete | Server → Client | Quest finished + reward data |`,
          `| AcceptQuest | Client → Server | Accept quest (validate not already active) |`,
        ]
      : []),
    ...(d.mechanics.includes("Trading")
      ? [
          `| TradeRequest | Client → Server | Initiate trade with target player |`,
          `| TradeUpdate | Server → Client | Trade state change notification |`,
          `| TradeAccept | Client → Server | Confirm or cancel trade |`,
        ]
      : []),
    ...(d.mechanics.includes("Crafting")
      ? [
          `| CraftItem | Client → Server | Request craft (validate materials server-side) |`,
          `| CraftResult | Server → Client | { success: boolean, item?: string } |`,
        ]
      : []),
    `| DataLoaded | Server → Client | All player data ready — hide loading screen |`,
    ``,
    `**RemoteFunctions** (create as \`RemoteFunction\` instances):`,
    `| Name | Returns | Notes |`,
    `|------|---------|-------|`,
    `| GetPlayerData | PlayerData snapshot | Never mutate the returned table |`,
    ...(d.mechanics.includes("Leaderboards")
      ? [`| GetLeaderboard | { name: string, value: number }[] | Top 10 players |`]
      : []),
    ``,
  );

  // ── Core Gameplay ─────────────────────────────────────────────────────────────
  push(`## ⚙️ CORE GAMEPLAY SYSTEMS`, ``);

  if (d.coreLoop) {
    push(`### 1. Core Game Loop`, ``, d.coreLoop, ``);
  }

  if (d.gameModes.length > 0) {
    push(`### 2. Game Modes`, ``, `Implement all of the following modes:`, ``);
    d.gameModes.forEach((m) => push(`- **${m}**`));
    push(``);
  }

  push(
    `### 3. Progression System`,
    ``,
    d.progression || "Implement XP-based leveling with increasing requirements per level.",
    ``,
    "```luau",
    `--!strict`,
    `-- XP curve: each level needs ~50% more XP than the previous`,
    `local function GetXPRequired(level: number): number`,
    `    return math.floor(100 * (level ^ 1.4))`,
    `end`,
    ``,
    `local function AwardXP(player: Player, amount: number)`,
    `    local data = PlayerData[player]`,
    `    data.XP += amount`,
    `    local leveled = false`,
    `    while data.XP >= data.XPToNextLevel do`,
    `        data.XP -= data.XPToNextLevel`,
    `        data.Level += 1`,
    `        data.XPToNextLevel = GetXPRequired(data.Level + 1)`,
    `        leveled = true`,
    `    end`,
    `    -- Always push HUD update`,
    `    RemoteEvents.UpdateHUD:FireClient(player, {`,
    `        Level = data.Level, XP = data.XP, XPToNextLevel = data.XPToNextLevel,`,
    `        ${currency} = data.${currency},`,
    `    })`,
    `    if leveled then`,
    `        RemoteEvents.ShowNotification:FireClient(player, "success", "Level Up! You are now Level " .. data.Level)`,
    `    end`,
    `end`,
    "```",
    ``,
  );

  if (d.abilities) {
    push(`### 4. Player Abilities & Powers`, ``, d.abilities, ``);
  }

  if (d.winCondition) {
    push(`### 5. Win / Lose Conditions`, ``, d.winCondition, ``);
  }

  if (d.mechanics.length > 0) {
    push(`### 6. Special Mechanics`, ``);

    const mechanicGuide: Record<string, string[]> = {
      Inventory: [
        "- Grid-based inventory using ScrollingFrame + UIGridLayout (6-col grid)",
        '- Item schema: `{ id: string, type: string, rarity: "Common"|"Rare"|"Epic"|"Legendary", amount: number, icon: string }`',
        "- Right-click context menu: Use / Equip / Drop / Inspect",
        "- Drag-and-drop on PC; tap-select → action buttons on mobile",
        "- Validate equip/drop on server — never trust client quantity",
      ],
      Crafting: [
        "- Recipe table in `GameConfig.luau`: `{ result, materials: {[itemId]: number}, time }`",
        "- ProximityPrompt on crafting table to open craft UI",
        "- Filter recipes to only show ones where player has all materials",
        "- Animate crafting progress bar; award item after server confirms",
      ],
      Trading: [
        "- Player clicks another player's character → Trade button appears",
        "- Both players add items/currency to offer panels",
        "- Both must click Accept; server validates both inventories before swapping",
        "- 5-second confirmation countdown after both accept",
        "- Log all trades to DataStore for dispute resolution",
      ],
      Pets: [
        "- Pets are NPC models stored in ReplicatedStorage, spawned on server",
        "- Follow owner using PathfindingService with 3-stud follow distance",
        "- Each pet has `{ speed: number, power: number, luck: number }` that passively buff player",
        "- Equip/unequip via inventory UI; max 1 active pet per player",
      ],
      "Quests/Missions": [
        "- Quest definitions in `QuestSystem.luau`: `{ id, name, description, objectives: [{type, target, count}], rewards: {xp, currency, items} }`",
        "- Quest giver NPCs with dialogue UI (ProximityPrompt → talk)",
        "- Progress counter fires `QuestUpdate` RemoteEvent on every increment",
        "- Completion plays fanfare sound + reward screen overlay",
      ],
      Leaderboards: [
        "- Use `OrderedDataStore` for each category (Level, Currency, Wins)",
        "- Update scores on PlayerRemoving and every 5 minutes for active players",
        "- Display top 10 globally + highlight local player's rank",
        "- Refresh UI every 60 seconds with smooth fade transition",
      ],
      "Mini-games": [
        "- Separate mini-game lobby with portal/door to enter",
        "- Rewards scale 1×–3× based on placement (1st/2nd/3rd+)",
        "- Use `TeleportService` if mini-game is a separate Place",
        "- Track mini-game wins in PlayerData for quests and leaderboard",
      ],
      Shop: [
        "- Tabs: Items | Consumables | Cosmetics | Limited",
        "- Preview panel with 3D viewport when available",
        "- Server validates price and currency balance before granting",
        "- Purchase history stored in PlayerData to prevent duplicate buys of one-time items",
      ],
      Building: [
        "- Grid-snapping system (stud-level precision)",
        "- Toolbar: Place | Rotate | Duplicate | Delete",
        "- Server validates position is within allowed plot bounds",
        "- Save/load builds to dedicated DataStore key per player",
      ],
      Dungeons: [
        "- Instanced dungeon: use TeleportService:TeleportToPrivateServer or StreamingEnabled zones",
        "- Wave-based enemy spawning with difficulty scaling per wave",
        "- Boss room unlocks after clearing all waves",
        "- Party system: leader starts dungeon, party joins via RemoteEvent",
      ],
      Farming: [
        "- Crop schema: `{ seedId, growTime, yieldItem, yieldAmount }`",
        "- Grow timer stored in PlayerData; check elapsed time on load/request",
        "- ProximityPrompt on plot to plant/harvest",
        "- Visual model swap: seed → sprout → full crop (3 stages)",
      ],
    };

    d.mechanics.forEach((m) => {
      push(`#### ${m}`, ``);
      const guide = mechanicGuide[m];
      if (guide) {
        guide.forEach((g) => push(g));
      } else {
        push(`- Implement ${m} system following Roblox best practices`);
        push(`- Server-authoritative: all state changes happen on server, synced to client`);
      }
      push(``);
    });
  }

  // ── Monetization ─────────────────────────────────────────────────────────────
  push(
    `## 💰 MONETIZATION SYSTEM`,
    ``,
    `Use \`MarketplaceService\` with proper async receipt handling. Replace all placeholder IDs with real ones from the Roblox Creator Dashboard.`,
    ``,
    "```luau",
    `--!strict`,
    `-- MonetizationService.server.luau`,
    `local MarketplaceService = game:GetService("MarketplaceService")`,
    `local Players           = game:GetService("Players")`,
    ``,
    `-- ⚠️  REPLACE ALL IDs WITH YOUR REAL ROBLOX CREATOR DASHBOARD IDs`,
    ``,
    `-- Developer Products: one-time purchase, can buy repeatedly`,
    `type ProductHandler = (player: Player) -> ()`,
    `local DEVELOPER_PRODUCTS: {[number]: ProductHandler} = {`,
  );

  const products = d.developerProducts
    ? d.developerProducts.split("\n").filter(Boolean)
    : [
        "x500 " + currency + ": Instantly award 500 " + currency,
        "x1000 " + currency + ": Instantly award 1000 " + currency,
      ];

  products.slice(0, 8).forEach((product, i) => {
    const pName = product.split(":")[0].trim();
    const pDesc = product.split(":").slice(1).join(":").trim();
    push(
      `    [${1001 + i}] = function(player: Player) -- ${pName}`,
      `        -- ${pDesc || "Implement reward logic here"}`,
      `        local data = PlayerData[player]`,
      `        if data then`,
      `            -- TODO: apply ${pName} reward`,
      `            RemoteEvents.UpdateHUD:FireClient(player, { ${currency} = data.${currency} })`,
      `            RemoteEvents.ShowNotification:FireClient(player, "success", "${pName} received!")`,
      `        end`,
      `    end,`,
    );
  });

  push(
    `}`,
    ``,
    `-- IMPORTANT: ProcessReceipt must be set exactly once and never yield`,
    `MarketplaceService.ProcessReceipt = function(info: MarketplaceService.PurchaseInfo)`,
    `    local player = Players:GetPlayerByUserId(info.PlayerId)`,
    `    if not player then`,
    `        return Enum.ProductPurchaseDecision.NotProcessedYet`,
    `    end`,
    `    local handler = DEVELOPER_PRODUCTS[info.ProductId]`,
    `    if handler then`,
    `        local ok, err = pcall(handler, player)`,
    `        if ok then return Enum.ProductPurchaseDecision.PurchaseGranted end`,
    `        warn("Product handler error:", err)`,
    `    end`,
    `    return Enum.ProductPurchaseDecision.NotProcessedYet`,
    `end`,
    ``,
    `-- Game Passes: one-time purchase, permanent ownership`,
    `local GAME_PASSES: {[number]: string} = {`,
  );

  const passes = d.gamePasses
    ? d.gamePasses.split("\n").filter(Boolean)
    : ["VIP Pass: Access to VIP area, 2× currency rewards"];

  passes.slice(0, 6).forEach((pass, i) => {
    const pName = pass.split(":")[0].trim();
    const pDesc = pass.split(":").slice(1).join(":").trim();
    push(`    [${2001 + i}] = "${pName}", -- ${pDesc || "Permanent upgrade"}`);
  });

  push(
    `}`,
    ``,
    `-- Check passes when player joins`,
    `local function ApplyGamePasses(player: Player, data: PlayerData)`,
    `    for passId, passName in GAME_PASSES do`,
    `        local ok, owned = pcall(`,
    `            MarketplaceService.UserOwnsGamePassAsync, MarketplaceService, player.UserId, passId`,
    `        )`,
    `        if ok and owned then`,
    `            local key = "Has" .. passName:gsub("[^%a%d]", "")`,
    `            ;(data :: any)[key] = true`,
    `            -- Apply in-game benefit here (speed boost, VIP area access, etc.)`,
    `        end`,
    `    end`,
    `end`,
    "```",
    ``,
  );

  if (d.developerProducts) {
    push(
      `**Developer Products to create in Creator Dashboard → Monetization → Developer Products:**`,
      ``,
    );
    products.forEach((p, i) => push(`- ID \`${1001 + i}\` (placeholder): ${p}`));
    push(``);
  }

  if (d.gamePasses) {
    push(`**Game Passes to create in Creator Dashboard → Monetization → Passes:**`, ``);
    passes.forEach((p, i) => push(`- ID \`${2001 + i}\` (placeholder): ${p}`));
    push(``);
  }

  if (d.freeVsPremium) {
    push(`**Free vs. Premium Content:**`, ``, d.freeVsPremium, ``);
  }

  if (d.premiumPerks) {
    push(`**Roblox Premium Member Perks:** ${d.premiumPerks}`, ``);
  }

  // ── GUI ────────────────────────────────────────────────────────────────────────
  push(
    `## 🖥️ GUI SPECIFICATIONS`,
    ``,
    `**Style:** ${d.uiStyle || "Modern & Clean"}`,
    `**Color Theme:** ${d.colorTheme || "Dark background, vibrant accents"}`,
    `**Font:** \`Font.new("rbxasset://fonts/families/GothamSSm.json", Enum.FontWeight.Bold)\` for headings, \`Regular\` weight for body — always use FontFace (not deprecated Font enum)`,
    ``,
    `### General Design Rules (Strict)`,
    `- All ScreenGuis: \`IgnoreGuiInset = true\`, \`ResetOnSpawn = false\`, \`ZIndexBehavior = Enum.ZIndexBehavior.Sibling\``,
    `- \`UICorner\` (\`CornerRadius = UDim.new(0, 8)\` for buttons, \`UDim.new(0, 16)\` for panels) on all Frame/TextButton`,
    `- \`UIStroke\` (\`Thickness = 1\`, \`Color = Color3.fromRGB(255,255,255)\`, \`Transparency = 0.9\`, \`ApplyStrokeMode = Enum.ApplyStrokeMode.Border\`) for subtle depth`,
    `- \`UIGradient\` on buttons: \`Rotation = 90\`, \`Color = ColorSequence.new({...})\` for polished glass/metallic look`,
    `- \`UIPadding\` on every layout container — NEVER hardcode positional offsets`,
    `- \`UIListLayout\` / \`UIGridLayout\` for arrangements with \`FillDirection\`, \`HorizontalAlignment\`, \`SortOrder = Enum.SortOrder.LayoutOrder\``,
    `- Tween opacity + position on open/close using \`TweenService\` with \`Enum.EasingStyle.Quart\`, \`Enum.EasingDirection.Out\`, 0.25s — never toggle \`Visible\` directly`,
    `- \`AutoScaleFrom\` plugin recommended, or manually use \`UDim2.fromScale()\` + \`UISizeConstraint\` for responsive scaling`,
    `- Use \`Scale = 0.5 + tween.progress * 0.5\` bounce-in for reward popups`,
    ``,
    `### Standard TweenInfo Presets (import from Utils.luau)`,
    "```luau",
    `--!strict`,
    `local TweenService = game:GetService("TweenService")`,
    ``,
    `local Tweens = {}`,
    `Tweens.Snappy   = TweenInfo.new(0.15, Enum.EasingStyle.Quart, Enum.EasingDirection.Out)`,
    `Tweens.Smooth   = TweenInfo.new(0.25, Enum.EasingStyle.Quart, Enum.EasingDirection.Out)`,
    `Tweens.Slow     = TweenInfo.new(0.5,  Enum.EasingStyle.Cubic, Enum.EasingDirection.InOut)`,
    `Tweens.Bounce   = TweenInfo.new(0.45, Enum.EasingStyle.Back,  Enum.EasingDirection.Out, 0, false, 0)`,
    `Tweens.Elastic  = TweenInfo.new(0.8,  Enum.EasingStyle.Elastic, Enum.EasingDirection.Out)`,
    ``,
    `function Tweens.Play(instance: Instance, info: TweenInfo, goal: {[string]: any}): Tween`,
    `    local tween = TweenService:Create(instance, info, goal)`,
    `    tween:Play()`,
    `    return tween`,
    `end`,
    ``,
    `return Tweens`,
    "```",
    ``,
    `### Button Interaction Pattern (mandatory for every TextButton)`,
    "```luau",
    `local function BindButton(btn: TextButton, callback: () -> ())`,
    `    local originalSize = btn.Size`,
    `    btn.MouseEnter:Connect(function()`,
    `        Tweens.Play(btn, Tweens.Snappy, { Size = UDim2.new(originalSize.X.Scale, originalSize.X.Offset + 4, originalSize.Y.Scale, originalSize.Y.Offset + 4) })`,
    `    end)`,
    `    btn.MouseLeave:Connect(function()`,
    `        Tweens.Play(btn, Tweens.Snappy, { Size = originalSize })`,
    `    end)`,
    `    btn.MouseButton1Down:Connect(function()`,
    `        Tweens.Play(btn, TweenInfo.new(0.08), { Size = UDim2.new(originalSize.X.Scale, originalSize.X.Offset - 2, originalSize.Y.Scale, originalSize.Y.Offset - 2) })`,
    `    end)`,
    `    btn.MouseButton1Up:Connect(function() Tweens.Play(btn, Tweens.Snappy, { Size = originalSize }) end)`,
    `    btn.MouseButton1Click:Connect(callback)`,
    `end`,
    "```",
    ``,
  );

  if (d.hudElements.length > 0) {
    push(`### HUD Elements`, ``);

    const hudGuide: Record<string, string[]> = {
      "Health bar": [
        "- Position: top-left corner, 180px wide × 18px tall",
        "- Heart icon (❤) left of bar; HP text right: `120 / 120`",
        "- Color: linear gradient Red → Orange → Green mapped to HP percentage",
        "- Tween bar width on change (0.2 s)",
      ],
      "Stamina bar": [
        "- Below health bar, same width, 10px tall",
        "- Cyan/blue color, depletes on sprint, regenerates at +10%/s when idle",
      ],
      "XP bar": [
        "- Full-width strip at very bottom of screen, 6px tall",
        "- Purple gradient; show `Level 5 — 340 / 700 XP` label above on hover",
        "- Level-up animation: flash white + particle burst",
      ],
      Minimap: [
        "- Circular frame, 130px diameter, top-right",
        "- White dot = local player; colored dots = teammates/enemies",
        "- Key location icons at correct positions",
        "- Hide on mobile when HUD space is tight (toggle button)",
      ],
      "Inventory hotbar": [
        "- Bottom-center, 8 slots (64×64 px each), horizontal row",
        "- Active slot: glow outline + slight scale-up animation",
        "- Keybind labels 1–8 in bottom-right corner of each slot",
        "- Drag-to-rearrange (PC); long-press context menu (mobile)",
      ],
      "Currency display": [
        `- Top-center, coin icon + ${currency} amount`,
        "- Bounce + number-count animation when currency increases",
        "- Red flash animation when insufficient funds",
      ],
      "Quest tracker": [
        "- Right-side panel, 220px wide, collapsible on mobile",
        "- Shows: quest name (bold) + progress `3 / 10 Enemies Defeated`",
        "- Completion: checkmark animation → slide out",
      ],
      Leaderboard: [
        "- Top-right overlay, 200px wide, shows top 3 + local player rank",
        "- Gold / Silver / Bronze icons for top 3",
        "- Auto-refresh every 30 s with fade transition",
      ],
      "Ability cooldowns": [
        "- Bottom-right grid (2×2 or row of 4), 48×48 px each",
        "- Circular sweep cooldown overlay using UIGradient rotation animation",
        "- Hotkeys E / Q / R / F shown in corners",
      ],
      Notifications: [
        "- Toast notifications slide in from top-right, auto-dismiss after 3 s",
        "- Types + colors: Info (blue), Success (green), Warning (orange), Reward (gold)",
        "- Stack up to 3 at once; oldest disappears when 4th arrives",
      ],
      Timer: [
        "- Top-center, large font, MM:SS format",
        "- Red + pulse animation when under 10 seconds",
      ],
      "Team scores": [
        "- Top-center scoreboard with team colors",
        "- Animate score increase with +1 pop",
      ],
    };

    d.hudElements.forEach((el) => {
      push(`#### ${el}`, ``);
      const guide = hudGuide[el];
      if (guide) guide.forEach((g) => push(g));
      else push(`- Implement ${el} following ${d.uiStyle || "clean"} design style`);
      push(``);
    });
  }

  if (d.menuDesign) {
    push(`### Main Menu & Screens`, ``, d.menuDesign, ``);
  }

  if (d.specialUIFeatures) {
    push(`### Special UI Features & Animations`, ``, d.specialUIFeatures, ``);
  }

  // ── Map ────────────────────────────────────────────────────────────────────────
  push(
    `## 🗺️ MAP & WORLD DESIGN`,
    ``,
    `| Property | Value |`,
    `|----------|-------|`,
    `| **Setting** | ${d.primarySetting || "Fantasy"} |`,
    `| **Map Size** | ${d.mapSize || "Medium"} |`,
    `| **Art Style** | ${d.artStyle || "Stylized"} |`,
    `| **Atmosphere** | ${d.atmosphere || "Epic & Immersive"} |`,
    ``,
  );

  if (d.keyLocations) {
    push(`### Key Areas & Locations`, ``, d.keyLocations, ``);
  }

  if (d.weatherFeatures.length > 0) {
    push(`### Weather & Time System`, ``);
    d.weatherFeatures.forEach((f) => push(`- **${f}**`));
    push(``);
    if (d.weatherFeatures.includes("Day/Night cycle")) {
      push(
        "```luau",
        `-- 20-minute full day/night cycle`,
        `local Lighting = game:GetService("Lighting")`,
        `local CYCLE_SECONDS = 1200`,
        ``,
        `game:GetService("RunService").Heartbeat:Connect(function(dt: number)`,
        `    Lighting.ClockTime = (Lighting.ClockTime + (dt / CYCLE_SECONDS) * 24) % 24`,
        `end)`,
        "```",
        ``,
      );
    }
  }

  if (d.environmentalFeatures) {
    push(`### Special Environmental Features`, ``, d.environmentalFeatures, ``);
  }

  // ── Technical ────────────────────────────────────────────────────────────────
  push(
    `## ⚡ TECHNICAL REQUIREMENTS`,
    ``,
    `### Security & Anti-Cheat (Priority: ${d.antiCheat || "Medium"})`,
    ``,
    "```luau",
    `-- Always validate RemoteEvent arguments before processing`,
    `local function ValidatePurchase(player: Player, itemId: unknown, quantity: unknown): boolean`,
    `    if type(itemId) ~= "string" then return false end`,
    `    if type(quantity) ~= "number" then return false end`,
    `    if quantity <= 0 or quantity > 100 then return false end`,
    `    if not VALID_ITEMS[itemId] then return false end`,
    `    local data = PlayerData[player]`,
    `    return data ~= nil and data.${currency} >= ITEM_PRICES[itemId] * quantity`,
    `end`,
    ``,
    `RemoteEvents.PurchaseItem.OnServerEvent:Connect(function(player: Player, itemId, qty)`,
    `    if not ValidatePurchase(player, itemId, qty) then`,
    `        warn(player.Name .. " sent invalid purchase request — possible exploit")`,
    `        return`,
    `    end`,
    `    -- Safe to process`,
    `end)`,
    "```",
    ``,
    `### Mobile Support (${d.mobileSupport || "Required"})`,
    `- All interactive elements ≥ 44×44 px`,
    `- Detect mobile with \`UserInputService.TouchEnabled\` and adjust UI layout`,
    `- Collapse HUD panels that overlap on small screens (320px wide minimum target)`,
    `- Test all gameplay actions with on-screen buttons (no keyboard-only actions)`,
    ``,
    `### Performance (${d.performancePriority || "Balance"})`,
    `- Enable **StreamingEnabled** for maps larger than ${d.mapSize === "Small/Arena" ? "100" : "500"} studs`,
    `- Pool frequently spawned objects (projectiles, effects) with ObjectPool pattern`,
    `- Use \`RunService.Heartbeat\` sparingly; prefer event-driven updates`,
    `- LOD: swap detailed models for low-poly versions past 150 studs from camera`,
    `- Target: 60 FPS on mid-range PC, 30 FPS on mobile`,
    ``,
  );

  if (d.robloxServices.length > 0) {
    push(`### Roblox Services to Use`, ``);
    const serviceNotes: Record<string, string> = {
      DataStore: "Wrap all calls in pcall(); use UpdateAsync for concurrent-safe writes",
      MessagingService: "Cross-server chat or events; max 1 MB/message, respect rate limits",
      TeleportService:
        "Teleport to sub-places; always send player data ahead via SetTeleportSetting",
      ProximityPrompts: "Attach to NPCs and interactables; set MaxActivationDistance appropriately",
      CustomCharacter: "Set StarterPlayer.CharacterAppearanceType to Custom",
      "Pathfinding NPC AI": "Use PathfindingService:CreatePath(); recompute on path blocked",
      "VFX/Particles":
        "Parent ParticleEmitters to attachments; call :Emit(n) instead of Enabled=true",
      "Custom Animations":
        "Load AnimationTracks from ReplicatedStorage; play on server for replication",
      TextChatService: "Use TextChatService (new) instead of deprecated Chat service",
      SoundService: "Store sounds in SoundService; play via :Play() with RollOffMaxDistance set",
      BadgesService: "Award badges server-side only with AwardBadge(); check HasBadgeAsync first",
    };
    d.robloxServices.forEach((s) => {
      const note = serviceNotes[s];
      push(`- **${s}**${note ? `: ${note}` : ""}`);
    });
    push(``);
  }

  // ── Advanced Roblox Patterns (mandatory reference) ───────────────────────────
  push(
    `## 🧩 ADVANCED ROBLOX PATTERNS — USE THESE, DO NOT REINVENT`,
    ``,
    `### ProximityPrompt (for all interactable objects)`,
    "```luau",
    `local prompt = Instance.new("ProximityPrompt")`,
    `prompt.ActionText = "Open"`,
    `prompt.ObjectText = "Chest"`,
    `prompt.HoldDuration = 0                        -- 0 = instant, >0 = hold-to-activate`,
    `prompt.KeyboardKeyCode = Enum.KeyCode.E`,
    `prompt.GamepadKeyCode = Enum.KeyCode.ButtonY`,
    `prompt.MaxActivationDistance = 8`,
    `prompt.Style = Enum.ProximityPromptStyle.Default -- or .Custom + your own GUI via ProximityPromptService.PromptShown`,
    `prompt.RequiresLineOfSight = true`,
    `prompt.Parent = chestModel.PrimaryPart`,
    `prompt.Triggered:Connect(function(player: Player)`,
    `    -- Server-side action, validated`,
    `end)`,
    "```",
    ``,
    `### CollectionService tagging (never traverse folders in loops)`,
    "```luau",
    `local CollectionService = game:GetService("CollectionService")`,
    `-- Tag any Instance in Studio via Properties → CollectionService, or in code:`,
    `CollectionService:AddTag(pickup, "Coin")`,
    ``,
    `for _, coin in CollectionService:GetTagged("Coin") do BindCoin(coin) end`,
    `CollectionService:GetInstanceAddedSignal("Coin"):Connect(BindCoin)`,
    `CollectionService:GetInstanceRemovedSignal("Coin"):Connect(UnbindCoin)`,
    "```",
    ``,
    `### PhysicsService collision groups (mandatory for player/NPC/projectile separation)`,
    "```luau",
    `local PhysicsService = game:GetService("PhysicsService")`,
    `PhysicsService:RegisterCollisionGroup("Players")`,
    `PhysicsService:RegisterCollisionGroup("NPCs")`,
    `PhysicsService:RegisterCollisionGroup("Projectiles")`,
    `PhysicsService:CollisionGroupSetCollidable("Players", "NPCs", true)`,
    `PhysicsService:CollisionGroupSetCollidable("Projectiles", "Projectiles", false)`,
    `-- Then set part.CollisionGroup = "Players" on character parts (via CharacterAdded)`,
    "```",
    ``,
    `### ContextActionService for player input (works on PC + mobile + gamepad automatically)`,
    "```luau",
    `local ContextActionService = game:GetService("ContextActionService")`,
    `local function OnSprint(action: string, state: Enum.UserInputState)`,
    `    if state == Enum.UserInputState.Begin then Character.Humanoid.WalkSpeed = 24`,
    `    elseif state == Enum.UserInputState.End then Character.Humanoid.WalkSpeed = 16 end`,
    `    return Enum.ContextActionResult.Sink`,
    `end`,
    `ContextActionService:BindAction("Sprint", OnSprint, true, Enum.KeyCode.LeftShift, Enum.KeyCode.ButtonL2)`,
    `-- 3rd arg: createTouchButton = true → mobile button appears automatically`,
    "```",
    ``,
    `### Attributes for typed instance metadata (never StringValue children)`,
    "```luau",
    `enemy:SetAttribute("MaxHealth", 100)`,
    `enemy:SetAttribute("XPReward", 25)`,
    `enemy:SetAttribute("IsBoss", false)`,
    ``,
    `local hp = enemy:GetAttribute("MaxHealth") :: number`,
    `enemy:GetAttributeChangedSignal("MaxHealth"):Connect(function() UpdateHealthBar() end)`,
    "```",
    ``,
    `### Ragdoll on death (professional feel)`,
    "```luau",
    `Character.Humanoid.Died:Connect(function()`,
    `    Character.Humanoid.BreakJointsOnDeath = false`,
    `    for _, motor in Character:GetDescendants() do`,
    `        if motor:IsA("Motor6D") then`,
    `            local socket = Instance.new("BallSocketConstraint")`,
    `            local a0, a1 = Instance.new("Attachment"), Instance.new("Attachment")`,
    `            a0.CFrame, a1.CFrame = motor.C0, motor.C1`,
    `            a0.Parent, a1.Parent = motor.Part0, motor.Part1`,
    `            socket.Attachment0, socket.Attachment1 = a0, a1`,
    `            socket.Parent = motor.Part0`,
    `            motor:Destroy()`,
    `        end`,
    `    end`,
    `end)`,
    "```",
    ``,
    `### Object pooling (mandatory for frequently spawned things — bullets, particles, VFX)`,
    "```luau",
    `local Pool = {}`,
    `Pool.__index = Pool`,
    ``,
    `function Pool.new(template: Instance, size: number, parent: Instance)`,
    `    local self = setmetatable({ available = {}, active = {}, template = template, parent = parent }, Pool)`,
    `    for _ = 1, size do`,
    `        local inst = template:Clone()`,
    `        inst.Parent = nil`,
    `        table.insert(self.available, inst)`,
    `    end`,
    `    return self`,
    `end`,
    ``,
    `function Pool:Acquire(): Instance`,
    `    local inst = table.remove(self.available) or self.template:Clone()`,
    `    inst.Parent = self.parent`,
    `    self.active[inst] = true`,
    `    return inst`,
    `end`,
    ``,
    `function Pool:Release(inst: Instance)`,
    `    self.active[inst] = nil`,
    `    inst.Parent = nil`,
    `    table.insert(self.available, inst)`,
    `end`,
    ``,
    `return Pool`,
    "```",
    ``,
    `### Loading screen (ReplicatedFirst pattern)`,
    "```luau",
    `-- Place this in ReplicatedFirst as LocalScript`,
    `local ReplicatedFirst = game:GetService("ReplicatedFirst")`,
    `local Players = game:GetService("Players")`,
    `ReplicatedFirst:RemoveDefaultLoadingScreen()`,
    `local screen = script.Parent:WaitForChild("LoadingGui")`,
    `screen.Parent = Players.LocalPlayer:WaitForChild("PlayerGui")`,
    `-- Wait for game to be ready, then fade`,
    `if not game:IsLoaded() then game.Loaded:Wait() end`,
    `-- Also wait for DataLoaded remote event before hiding`,
    "```",
    ``,
    `### Client-side prediction pattern (for combat/movement responsiveness)`,
    `- Fire client action locally IMMEDIATELY (play animation, VFX)`,
    `- Simultaneously send \`RemoteEvent:FireServer(action, timestamp)\` to server`,
    `- Server validates, computes true result, fires back \`ResultConfirmed(state)\``,
    `- Client reconciles: if server state differs, snap to server truth (may briefly rubber-band)`,
    `- Use \`workspace:GetServerTimeNow()\` for synchronized timestamps`,
    ``,
    `### Cross-server communication (MessagingService for shouts/global events)`,
    "```luau",
    `local MessagingService = game:GetService("MessagingService")`,
    `MessagingService:SubscribeAsync("GlobalAnnouncement", function(message)`,
    `    -- Broadcast to all players in this server`,
    `end)`,
    `-- Max 1 MB payload, 150 subscriptions/min per server, 20 sends/sec per topic`,
    "```",
    ``,
  );

  // ── Implementation Order ──────────────────────────────────────────────────────
  push(
    `## 📌 IMPLEMENTATION ORDER`,
    ``,
    `Follow this sequence — each step depends on the previous:`,
    ``,
    `1. **Project Structure** — Create all folders, RemoteEvents, RemoteFunctions in Explorer`,
    `2. **GameConfig.luau** — All constants (item IDs, prices, XP curve, map bounds)`,
    `3. **DataManager** — Save/load with DEFAULT_DATA, auto-save loop, PlayerRemoving handler`,
    `4. **GameServer** — Player joined/leaving, bind RemoteEvents, basic game loop`,
    `5. **HUD Framework** — UIManager client + LoadingScreen → DataLoaded → hide screen`,
    `6. **Progression** — AwardXP, level-up, HUD sync`,
    `7. **Monetization** — Developer Products + Game Pass checks on join`,
    ...(d.mechanics.includes("Inventory")
      ? [`8. **Inventory System** — Server storage + client grid UI`]
      : []),
    ...(d.mechanics.includes("Shop")
      ? [`9. **Shop System** — Item catalog + purchase validation flow`]
      : []),
    ...(d.mechanics.includes("Quests/Missions")
      ? [`10. **Quest System** — Quest definitions + NPC giver + tracker UI`]
      : []),
    ...(d.mechanics.includes("Pets")
      ? [`11. **Pet System** — Spawn, pathfinding follow, stat application`]
      : []),
    ...(d.mechanics.includes("Leaderboards")
      ? [`12. **Leaderboard** — OrderedDataStore + refresh loop + UI`]
      : []),
    `- **Map Build** — Construct all key areas, spawn points, NPC placements`,
    `- **Polish** — Sounds, particle VFX, screen-shake, transition animations`,
    `- **Team Test** — Test with 2+ players using Studio Team Test before publishing`,
    ``,
  );

  // ── Quality ───────────────────────────────────────────────────────────────────
  push(
    `## ✅ QUALITY CHECKLIST`,
    ``,
    `Before publishing, verify:`,
    `- [ ] \`--!strict\` in every ModuleScript and Script`,
    `- [ ] All DataStore calls wrapped in pcall()`,
    `- [ ] No client-trusted values (all quantities/IDs validated server-side)`,
    `- [ ] Loading screen hides only after DataLoaded event fires`,
    `- [ ] UI fully functional with both keyboard+mouse AND touchscreen`,
    `- [ ] No memory leaks: all :Connect() calls stored and :Disconnect()ed on cleanup`,
    `- [ ] Studio Team Test passes with 2 players without errors in Output`,
    `- [ ] Monetization tested with Roblox's "Test in Studio → Prompt Purchase" flow`,
    `- [ ] No deprecated APIs (no legacy Animate scripts, no old Chat service)`,
    `- [ ] All developer product IDs and pass IDs replaced with real Creator Dashboard values`,
    ``,
  );

  if (d.developerNotes) {
    push(`## 📝 ADDITIONAL NOTES FROM DEVELOPER`, ``, d.developerNotes, ``);
  }

  push(
    `---`,
    ``,
    `*Forged with Promptive — promptive.pl/roblox · canonical Roblox prompts: promptive.pl/canon*`,
    `*${name} · ${d.genre || "Game"} · Audience: ${d.ageGroup || "All ages"} · Players: ${d.maxPlayers || "20"}/server*`,
  );

  return sections.join("\n");
}
