// The Last Elevator — Floor 5 V7.6 minimal UI refresh (2026-11-26)
// Original five maps, all main.ts and original main.blocks are UNCHANGED.
// Floor 5: stand tiles are passable; touching jewelry/keycards collects them.
// 7 moving advanced cameras: 4 corner loops, 2 up/down patrols, 1 core loop.
// 6 low-level perimeter cameras stay stationary.
// V5 changes:
// - Iron gate now uses a 4-digit corner password instead of a silver card.
// - Four subtle corner digits randomize each run.
// - Corner patrols use speed tiers from slowest NW to fastest SW.
// - Core vault camera is slower and has a 2-tile radius.
// - Detection rings are visually thinner.
// - Jewelry art has been redesigned.
namespace SpriteKind {
    export const Floor5Camera = SpriteKind.create()
    export const Floor5Range = SpriteKind.create()
    export const Floor5Keycard = SpriteKind.create()
    export const Floor5CodeHint = SpriteKind.create()
    export const Floor5Result = SpriteKind.create()
    // Keep SpriteKind.Tresure from original game (original spelling).
}

let F5_StandX: number[] = [1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21, 1, 21, 1, 9, 10, 11, 12, 13, 15, 16, 17, 21, 9, 13, 15, 17, 11, 17, 11, 17, 9, 13, 15, 17, 1, 3, 9, 10, 11, 12, 13, 15, 16, 17, 21, 1, 21, 1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21]
let F5_StandY: number[] = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 3, 3, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 6, 6, 6, 6, 7, 7, 8, 8, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 12, 12, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 14]
let F5_CameraX: number[] = [6, 11, 16, 0, 22, 6, 16, 11, 0, 22, 6, 11, 16]
let F5_CameraY: number[] = [0, 0, 0, 3, 3, 4, 4, 11, 12, 12, 15, 15, 15]
// Advanced camera paths (7): NW, NE, inner-left, inner-right, core, SW, SE.
// Other six original camera points on north/south edges remain low-level.
let F5_IsHigh: number[] = [0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0]
let F5_Cameras: Sprite[] = []
let F5_Halos: Sprite[] = []
let F5_CameraWX: number[] = []
let F5_CameraWY: number[] = []
let F5_Active = false
let F5_Total = 0
let F5_Needed = 8
let F5_Limit = 17
let F5_LastHit = -2500
let F5_IronOpen = false
let F5_GoldOpen = false
let F5_HasIron = false
let F5_HasGold = false
let F5_IronCard: Sprite = null
let F5_GoldCard: Sprite = null
let F5_CodeDigits: number[] = []
let F5_CodeHints: Sprite[] = []
let F5_TerminalBusy = false
let F5_CodePanel: Sprite = null
let F5_InputDigits: number[] = [0, 0, 0, 0]
let F5_InputIndex = 0
let F5_Completed = false
let F5_StartTime = 0
let F5_AlarmCount = 0
let F5_CodeFails = 0
let F5_TerminalArmed = true
let F5_GoldPadArmed = true
let F5_SafeUntil = 0
let F5_LastKeyAt = -500
let F5_OldUp = false
let F5_OldDown = false
let F5_OldLeft = false
let F5_OldRight = false
// Read A/B directly as button edges in the update loop. Native callbacks
// were unreliable for the password panel even though arrow polling worked.
let F5_OldA = false
let F5_OldB = false
let F5_PanelReadyAt = 0

// Thin transparent visual rings move with the camera; they do not block the player.
function F5_Ring(radius: number, advanced: boolean): Image {
    let im = image.create(radius * 2 + 3, radius * 2 + 3)
    let center = radius + 1
    for (let yy = 0; yy < im.height; yy++) {
        for (let xx = 0; xx < im.width; xx++) {
            let dx = xx - center
            let dy = yy - center
            let dist2 = dx * dx + dy * dy
            let edge = Math.abs(dist2 - radius * radius)
            let threshold = Math.max(10, Math.idiv(radius * 3, 4))
            if (edge <= threshold) {
                im.setPixel(xx, yy, 2)
            }
        }
    }
    if (advanced) {
        let marksX = [0, radius, 0, -radius]
        let marksY = [-radius, 0, radius, 0]
        for (let i = 0; i < 4; i++) {
            im.setPixel(center + marksX[i], center + marksY[i], 4)
        }
    }
    return im
}

// 16x16 pixel cards: rounded beveled metal, a contact chip and circuit traces.
// Silver = cyan access line, Gold = dual amber access lines.
function F5_CardArt(gold: boolean): Image {
    if (gold) return img`
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
            . . 1 1 1 1 1 1 1 1 1 1 5 . . .
            . 5 1 f f f f f f f f f f 5 f .
            . 5 1 4 4 4 4 f f f f f 5 5 f .
            . 5 f 4 5 f 4 5 5 5 5 f f 5 f .
            . 5 f 4 f 5 4 f f f 5 f f 5 f .
            . 5 f 4 4 4 4 f f f f 4 f 5 f .
            . 5 f f f f f f 4 4 4 4 f 5 f .
            . 5 f 5 5 5 f 5 5 5 f 1 f 5 f .
            . 5 f f f f f f f f f f 4 5 f .
            . . 5 5 5 5 5 5 5 5 5 5 5 . f .
            . . f f f f f f f f f f f f . .
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
        `
    return img`
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
            . . c c c c c c c c c c e . . .
            . e 1 9 9 9 9 9 9 9 9 9 9 e f .
            . e 1 c c c c 9 9 9 9 9 c e f .
            . e 9 c e f c 6 6 6 6 9 9 e f .
            . e 9 c f e c 9 9 9 6 9 9 e f .
            . e 9 c c c c 9 9 9 9 c 9 e f .
            . e 9 9 9 9 9 9 c c c c 9 e f .
            . e 9 6 6 6 9 9 9 9 9 1 9 e f .
            . e 9 9 9 9 9 9 9 9 9 9 7 e f .
            . . e e e e e e e e e e e . f .
            . . f f f f f f f f f f f f . .
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
        `
}

// Randomize the gold card inside the central room.
// The iron gate no longer uses a silver card in V5.
function F5_CreateCard(gold: boolean) {
    let candidates: number[] = []
    for (let s = 0; s < F5_StandX.length; s++) {
        let x = F5_StandX[s]
        let y = F5_StandY[s]
        if (gold) {
            if (x >= 9 && x <= 13 && y >= 5 && y <= 10) candidates.push(s)
        } else {
            if (y <= 3 || y >= 12) candidates.push(s)
        }
    }
    let pick = candidates[Math.randomRange(0, candidates.length - 1)]
    let card = sprites.create(F5_CardArt(gold), SpriteKind.Floor5Keycard)
    tiles.placeOnTile(card, tiles.getTileLocation(F5_StandX[pick], F5_StandY[pick]))
    card.z = 4
    card.setFlag(SpriteFlag.Ghost, true)
    if (gold) F5_GoldCard = card
    else F5_IronCard = card
}

function F5_IsOccupied(col: number, row: number): boolean {
    for (let gem of sprites.allOfKind(SpriteKind.Tresure)) {
        if (gem.tilemapLocation().column == col && gem.tilemapLocation().row == row) return true
    }
    for (let card of sprites.allOfKind(SpriteKind.Floor5Keycard)) {
        if (card.tilemapLocation().column == col && card.tilemapLocation().row == row) return true
    }
    return false
}

function F5_JewelArt(kind: number): Image {
    if (kind == 0) return img`
            . . . . . . . . . . . . . . . .
            . . . . . . . 1 1 . . . . . . .
            . . . . . . 1 8 8 1 . . . . . .
            . . . . . 1 8 f f 8 1 . . . . .
            . . . . 1 8 f f f f 8 1 . . . .
            . . . . 1 8 f f 1 f 8 1 . . . .
            . . . . 1 8 f 1 1 1 8 1 . . . .
            . . . . 1 8 f f 1 f 8 1 . . . .
            . . . . 1 8 f f f f 8 1 . . . .
            . . . . . 1 8 f f 8 1 . . . . .
            . . . . . . 1 8 8 1 . . . . . .
            . . . . . . . 1 1 . . . . . . .
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
        `
    else if (kind == 1) return img`
            . . . . . . . f . . . . . . . .
            . . . . . . f 1 f . . . . . . .
            . . . . . f 1 b 1 f . . . . . .
            . . . . f 1 b f b 1 f . . . . .
            . . . f 1 b f 1 f b 1 f . . . .
            . . f 1 b f 1 1 1 f b 1 f . . .
            . f 1 b f 1 1 9 1 1 f b 1 f . .
            . . f 1 b f 1 1 1 f b 1 f . . .
            . . . f 1 b f 1 f b 1 f . . . .
            . . . . f 1 b f b 1 f . . . . .
            . . . . . f 1 b 1 f . . . . . .
            . . . . . . f 1 f . . . . . . .
            . . . . . . . f . . . . . . . .
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
        `
    else if (kind == 2) return img`
            . . . . . . . d . . . . . . . .
            . . . . . . d 7 d . . . . . . .
            . . . . . d 7 7 7 d . . . . . .
            . . . . d 7 7 d 7 7 d . . . . .
            . . . d 7 7 d d d 7 7 d . . . .
            . . d 7 7 d 7 7 7 d 7 7 d . . .
            . d 7 7 d 7 7 f 7 7 d 7 7 d . .
            . . d 7 7 d 7 7 7 d 7 7 d . . .
            . . . d 7 7 d d d 7 7 d . . . .
            . . . . d 7 7 d 7 7 d . . . . .
            . . . . . d 7 7 7 d . . . . . .
            . . . . . . d 7 d . . . . . . .
            . . . . . . . d . . . . . . . .
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
        `
    else if (kind == 3) return img`
            . . . . . . . 5 . . . . . . . .
            . . . . . . 5 4 5 . . . . . . .
            . . . . . 5 4 4 4 5 . . . . . .
            . . . . 5 4 4 5 4 4 5 . . . . .
            . . . 5 4 4 5 5 5 4 4 5 . . . .
            . . 5 4 4 5 4 4 4 5 4 4 5 . . .
            . 5 4 4 5 4 4 f 4 4 5 4 4 5 . .
            . . 5 4 4 5 4 4 4 5 4 4 5 . . .
            . . . 5 4 4 5 5 5 4 4 5 . . . .
            . . . . 5 4 4 5 4 4 5 . . . . .
            . . . . . 5 4 4 4 5 . . . . . .
            . . . . . . 5 4 5 . . . . . . .
            . . . . . . . 5 . . . . . . . .
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
        `
    else if (kind == 4) return img`
            . . . . . . . 4 . . . . . . . .
            . . . . . . 4 5 4 . . . . . . .
            . . . . . 4 5 5 5 4 . . . . . .
            . . . . 4 5 5 4 5 5 4 . . . . .
            . . . 4 5 5 4 4 4 5 5 4 . . . .
            . . 4 5 5 4 5 5 5 4 5 5 4 . . .
            . 4 5 5 4 5 5 f 5 5 4 5 5 4 . .
            . . 4 5 5 4 5 5 5 4 5 5 4 . . .
            . . . 4 5 5 4 4 4 5 5 4 . . . .
            . . . . 4 5 5 4 5 5 4 . . . . .
            . . . . . 4 5 5 5 4 . . . . . .
            . . . . . . 4 5 4 . . . . . . .
            . . . . . . . 4 . . . . . . . .
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
        `
    return img`
            . . . . . . . . . . . . . . . .
            . . . . . . . 5 5 . . . . . . .
            . . . . . . 5 4 4 5 . . . . . .
            . . . . . 5 4 e e 4 5 . . . . .
            . . . . 5 4 e e e e 4 5 . . . .
            . . . . 5 4 e e 4 e 4 5 . . . .
            . . . . 5 4 e 4 4 4 4 5 . . . .
            . . . . 5 4 e e 4 e 4 5 . . . .
            . . . . 5 4 e e e e 4 5 . . . .
            . . . . . 5 4 e e 4 5 . . . . .
            . . . . . . 5 4 4 5 . . . . . .
            . . . . . . . 5 5 . . . . . . .
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
        `
}

function F5_DigitArt(digit: number): Image {
    let pats = [
        "111101101101111",
        "010110010010111",
        "111001111100111",
        "111001111001111",
        "101101111001001",
        "111100111001111",
        "111100111101111",
        "111001001001001",
        "111101111101111",
        "111101111001111"
    ]
    let pat = pats[digit]
    let im = image.create(8, 8)
    let k = 0
    for (let row = 0; row < 5; row++) {
        for (let col = 0; col < 3; col++) {
            if (pat.charAt(k) == "1") {
                // Same 8x8 size, clearer teal stroke over a charcoal shadow.
                if (col + 3 < 8 && row + 2 < 8) im.setPixel(col + 3, row + 2, 15)
                im.setPixel(col + 2, row + 1, 6)
            }
            k += 1
        }
    }
    return im
}

function F5_CodeString(): string {
    let text = ""
    for (let d of F5_CodeDigits) text = text + d
    return text
}

function F5_CreateCodeHints() {
    F5_CodeDigits = []
    F5_CodeHints = []
    let cols = [2, 20, 20, 2]
    let rows = [2, 2, 13, 13]
    for (let i = 0; i < 4; i++) {
        let digit = Math.randomRange(0, 9)
        F5_CodeDigits.push(digit)
        let hint = sprites.create(F5_DigitArt(digit), SpriteKind.Floor5CodeHint)
        tiles.placeOnTile(hint, tiles.getTileLocation(cols[i], rows[i]))
        hint.setFlag(SpriteFlag.Ghost, true)
        hint.z = 1
        F5_CodeHints.push(hint)
    }
}

// Align every item's visible pixels to the center of its 16x16 tile.
function F5_CenterJewel(source: Image): Image {
    let minX = 16
    let minY = 16
    let maxX = -1
    let maxY = -1
    for (let y = 0; y < 16; y++) {
        for (let x = 0; x < 16; x++) {
            if (source.getPixel(x, y) != 0) {
                minX = Math.min(minX, x)
                minY = Math.min(minY, y)
                maxX = Math.max(maxX, x)
                maxY = Math.max(maxY, y)
            }
        }
    }
    if (maxX < 0) return source
    let offsetX = Math.idiv(15 - minX - maxX, 2)
    let offsetY = Math.idiv(15 - minY - maxY, 2)
    let centered = image.create(16, 16)
    for (let y = 0; y < 16; y++) {
        for (let x = 0; x < 16; x++) {
            let c = source.getPixel(x, y)
            let tx = x + offsetX
            let ty = y + offsetY
            if (c != 0 && tx >= 0 && tx < 16 && ty >= 0 && ty < 16) {
                centered.setPixel(tx, ty, c)
            }
        }
    }
    return centered
}

function F5_Spawn() {
    if (Floor != 5 || !F5_Active) return
    if (sprites.allOfKind(SpriteKind.Tresure).length >= F5_Limit) return
    let start = Math.randomRange(0, F5_StandX.length - 1)
    for (let i = 0; i < F5_StandX.length; i++) {
        let slot = (start + i) % F5_StandX.length
        let col = F5_StandX[slot]
        let row = F5_StandY[slot]
        if (!F5_IsOccupied(col, row)) {
            let gem = sprites.create(F5_CenterJewel(F5_JewelArt(Math.randomRange(0, 5))), SpriteKind.Tresure)
            tiles.placeOnTile(gem, tiles.getTileLocation(col, row))
            gem.setFlag(SpriteFlag.Ghost, true)
            gem.z = 3
            return
        }
    }
}

function F5_SetGate(col: number, opened: boolean) {
    tiles.setWallAt(tiles.getTileLocation(col, 7), !opened)
    tiles.setWallAt(tiles.getTileLocation(col, 8), !opened)
}

function F5_OpenGate(col: number) {
    // Keep the user's original special doorway tiles until the card is used.
    // After unlocking, both visible door tiles become walkable purple floor.
    if (col == 8) F5_IronOpen = true
    if (col == 14) F5_GoldOpen = true
    for (let row = 7; row <= 8; row++) {
        let door = tiles.getTileLocation(col, row)
        tiles.setTileAt(door, sprites.dungeon.darkGroundCenter)
        tiles.setWallAt(door, false)
    }
}

// Exact movement path matching the player's yellow annotations:
// 4 corners orbit, 2 interior cameras go up/down, core circles the vault.
function F5_MoveCameras() {
    if (Floor != 5 || !F5_Active) return
    let base = game.runtime() * 0.00084
    for (let i = 0; i < F5_Cameras.length; i++) {
        let camera = F5_Cameras[i]
        let halo = F5_Halos[i]
        let x = F5_CameraX[i] * 16 + 8
        let y = F5_CameraY[i] * 16 + 8
        if (i == 3) { // north-west circular patrol: slowest
            x = 40 + Math.round(20 * Math.cos(base * 0.66))
            y = 56 + Math.round(20 * Math.sin(base * 0.66))
        } else if (i == 4) { // north-east circular patrol: a bit faster
            x = 328 + Math.round(20 * Math.cos(-base * 0.82))
            y = 56 + Math.round(20 * Math.sin(-base * 0.82))
        } else if (i == 5) { // inner left up/down
            x = 104
            y = 128 + Math.round(35 * Math.sin(base * 0.98))
        } else if (i == 6) { // inner right up/down, opposing phase
            x = 264
            y = 128 + Math.round(35 * Math.sin(base * 0.98 + 3.14159))
        } else if (i == 7) { // core vault circular patrol: slower, cleaner
            x = 184 + Math.round(22 * Math.cos(base * 0.58))
            y = 120 + Math.round(22 * Math.sin(base * 0.58))
        } else if (i == 8) { // south-west circular patrol: fastest
            x = 40 + Math.round(20 * Math.cos(-base * 1.12))
            y = 200 + Math.round(20 * Math.sin(-base * 1.12))
        } else if (i == 9) { // south-east circular patrol: faster
            x = 328 + Math.round(20 * Math.cos(base * 0.96))
            y = 200 + Math.round(20 * Math.sin(base * 0.96))
        }
        camera.setPosition(x, y)
        halo.setPosition(x, y)
        F5_CameraWX[i] = x
        F5_CameraWY[i] = y
    }
}

function F5_Initialize() {
    F5_Active = false
    F5_Completed = false
    F5_StartTime = game.runtime()
    F5_AlarmCount = 0
    F5_CodeFails = 0
    F5_Total = 0
    F5_LastHit = -2500
    F5_TerminalBusy = false
    F5_CodePanel = null
    F5_InputDigits = [0, 0, 0, 0]
    F5_InputIndex = 0
    F5_TerminalArmed = true
    F5_GoldPadArmed = true
    F5_SafeUntil = 0
    F5_OldA = controller.A.isPressed()
    F5_OldB = controller.B.isPressed()
    F5_PanelReadyAt = 0
    F5_IronOpen = false
    F5_GoldOpen = false
    F5_HasIron = false
    F5_HasGold = false
    F5_IronCard = null
    F5_GoldCard = null
    F5_Cameras = []
    F5_Halos = []
    F5_CameraWX = []
    F5_CameraWY = []
    for (let old of sprites.allOfKind(SpriteKind.Tresure)) sprites.destroy(old)
    for (let old of sprites.allOfKind(SpriteKind.Floor5Keycard)) sprites.destroy(old)
    for (let old of sprites.allOfKind(SpriteKind.Floor5Camera)) sprites.destroy(old)
    for (let old of sprites.allOfKind(SpriteKind.Floor5Range)) sprites.destroy(old)
    for (let old of sprites.allOfKind(SpriteKind.Floor5CodeHint)) sprites.destroy(old)
    for (let old of sprites.allOfKind(SpriteKind.Floor5Result)) sprites.destroy(old)
    mySprite.setFlag(SpriteFlag.Ghost, false)
    // User decision: the exhibit stands DO NOT have barriers.
    // Walk onto a stand and touch an item to collect it, no A press needed.
    for (let i = 0; i < F5_StandX.length; i++) {
        tiles.setWallAt(tiles.getTileLocation(F5_StandX[i], F5_StandY[i]), false)
    }
    F5_SetGate(8, false)
    F5_SetGate(14, false)
    let lowRing = F5_Ring(22, false)
    let highRing = F5_Ring(27, true)
    let coreRing = F5_Ring(32, true)
    for (let i = 0; i < F5_CameraX.length; i++) {
        let advanced = F5_IsHigh[i] == 1
        // Remove the printed static camera tile for moving cameras.
        if (advanced) {
            tiles.setTileAt(tiles.getTileLocation(F5_CameraX[i], F5_CameraY[i]), sprites.dungeon.floorLight0)
        }
        let halo = sprites.create(!advanced ? lowRing : (i == 7 ? coreRing : highRing), SpriteKind.Floor5Range)
        halo.setFlag(SpriteFlag.Ghost, true)
        halo.z = 0
        let camera = sprites.create(advanced ? img`
            . . . . . . . .
            . . . 2 2 . . .
            . . 2 4 4 2 . .
            . 2 4 f f 4 2 .
            . 2 4 f f 4 2 .
            . . 2 4 4 2 . .
            . . . 2 2 . . .
            . . . . . . . .
        ` : img`
            . . . . . . . .
            . . . d d . . .
            . . d 2 2 d . .
            . . d f f d . .
            . . d f f d . .
            . . d 2 2 d . .
            . . . d d . . .
            . . . . . . . .
        `, SpriteKind.Floor5Camera)
        camera.setFlag(SpriteFlag.Ghost, true)
        camera.z = 2
        F5_Cameras.push(camera)
        F5_Halos.push(halo)
        F5_CameraWX.push(F5_CameraX[i] * 16 + 8)
        F5_CameraWY.push(F5_CameraY[i] * 16 + 8)
    }
    F5_Active = true
    F5_MoveCameras()
    F5_CreateCodeHints()
    F5_CreateCard(true)
    // Finite loot: roll 17 displays ONCE. Collected jewels never reappear.
    for (let g = 0; g < F5_Limit; g++) F5_Spawn()
    info.setScore(0)
    // Main story already displayed the chosen-language Floor 5 introduction.
}

function F5_Visible(cx: number, cy: number): boolean {
    let dx = mySprite.x - cx
    let dy = mySprite.y - cy
    let steps = Math.idiv(Math.max(Math.abs(dx), Math.abs(dy)), 5)
    if (steps < 1) return true
    let ccol = Math.idiv(cx, 16)
    let crow = Math.idiv(cy, 16)
    let pc = mySprite.tilemapLocation().column
    let pr = mySprite.tilemapLocation().row
    for (let i = 1; i < steps; i++) {
        let xx = Math.idiv(cx + Math.idiv(dx * i, steps), 16)
        let yy = Math.idiv(cy + Math.idiv(dy * i, steps), 16)
        if ((xx != ccol || yy != crow) && (xx != pc || yy != pr)) {
            if (tiles.tileAtLocationIsWall(tiles.getTileLocation(xx, yy))) return false
        }
    }
    return true
}

function F5_Alert() {
    if (!F5_Active || Floor != 5 || F5_TerminalBusy) return
    if (game.runtime() < F5_SafeUntil) return
    if (game.runtime() - F5_LastHit < 1500) return
    for (let i = 0; i < F5_CameraWX.length; i++) {
        let radius = F5_IsHigh[i] == 1 ? (i == 7 ? 32 : 27) : 22
        let dx = mySprite.x - F5_CameraWX[i]
        let dy = mySprite.y - F5_CameraWY[i]
        if (dx * dx + dy * dy <= radius * radius && F5_Visible(F5_CameraWX[i], F5_CameraWY[i])) {
            F5_LastHit = game.runtime()
            F5_AlarmCount += 1
            music.playTone(196, 65)
            scene.cameraShake(2, 150)
            info.changeLifeBy(-1)
            tiles.placeOnTile(mySprite, tiles.getTileLocation(3, 7))
            mySprite.setVelocity(0, 0)
            HC_Say(mySprite, "警报！", "ALARM!", 4900)
            return
        }
    }
}

// Contact pickups: jewels and the gold card can be walked over.
function F5_Collect() {
    if (!F5_Active || Floor != 5) return
    if (F5_GoldCard != null && Math.abs(mySprite.x - F5_GoldCard.x) < 13 && Math.abs(mySprite.y - F5_GoldCard.y) < 13) {
        sprites.destroy(F5_GoldCard)
        F5_GoldCard = null
        F5_HasGold = true
        music.playTone(988, 80)
        HC_Say(mySprite, "金卡", "Gold card", 5500)
        return
    }
    for (let gem of sprites.allOfKind(SpriteKind.Tresure)) {
        if (Math.abs(mySprite.x - gem.x) < 13 && Math.abs(mySprite.y - gem.y) < 13) {
            sprites.destroy(gem)
            F5_Total += 1
            info.setScore(F5_Total)
            music.playTone(880, 50)
            if (F5_Total >= F5_Needed) HC_Say(mySprite, "8件珠宝，去金库", "8 jewels. Find vault", 5700)
            else mySprite.sayText(HC_Text("珠宝 ", "Jewel ") + F5_Total + "/" + F5_Needed, 4800, false)
            // No automatic respawn: a collected display stays empty.
            return
        }
    }
}

// Chinese/English keypad art is rendered into pixels, independent of the
// MakeCode built-in input widget's untranslatable system button labels.
// Layout verified in exact Arcade 160x120 coordinates: title, hint, 4 slots,
// and controls occupy separate non-overlapping rows.
function F5_CodeArt(chinese: boolean): Image {
    let panel = image.create(160, 120)
    panel.fillRect(0, 0, 160, 120, 9)
    panel.drawRect(0, 0, 160, 120, 6)
    panel.drawRect(2, 2, 156, 116, 1)
    panel.fillRect(10, 10, 140, 22, 15)
    panel.fillRect(14, 14, 132, 4, 5)
    panel.drawRect(14, 14, 132, 14, 6)
    for (let i = 0; i < 4; i++) {
        let slotX = 18 + i * 31
        panel.drawRect(slotX, 44, 25, 37, 6)
        panel.fillRect(slotX + 1, 45, 23, 35, 15)
        panel.fillRect(slotX + 4, 76, 17, 2, 6)
    }
    panel.fillRect(18, 97, 50, 12, 7)
    panel.fillRect(92, 97, 50, 12, 2)
    panel.drawRect(18, 97, 50, 12, 1)
    panel.drawRect(92, 97, 50, 12, 1)
    panel.fillRect(24, 101, 8, 4, 1)
    panel.fillRect(98, 101, 8, 4, 1)
    panel.fillRect(35, 101, 20, 4, 15)
    panel.fillRect(109, 101, 20, 4, 15)
    return panel
}


// Larger 3x5 keypad numerals, drawn at the center of their individual slots.
function F5_DrawInputNumeral(panel: Image, digit: number, x: number, y: number) {
    let patterns = [
        "111101101101111", "010110010010111", "111001111100111",
        "111001111001111", "101101111001001", "111100111001111",
        "111100111101111", "111001001001001", "111101111101111",
        "111101111001111"
    ]
    let pattern = patterns[digit]
    for (let row = 0; row < 5; row++) {
        for (let col = 0; col < 3; col++) {
            if (pattern.charAt(row * 3 + col) == "1") {
                panel.fillRect(x + col * 3, y + row * 3, 3, 3, 5)
            }
        }
    }
}


function F5_DrawCodePanel() {
    let panel = F5_CodeArt(HC_Chinese)
    for (let i = 0; i < 4; i++) {
        let slotX = 19 + i * 30
        if (i == F5_InputIndex) {
            panel.drawRect(slotX, 51, 26, 31, 5)
            panel.fillRect(slotX + 4, 78, 18, 2, 5)
        } else {
            panel.fillRect(slotX + 5, 79, 16, 1, 6)
        }
        F5_DrawInputNumeral(panel, F5_InputDigits[i], slotX + 8, 58)
    }
    if (F5_CodePanel == null) {
        F5_CodePanel = sprites.create(panel, SpriteKind.Floor5Result)
        F5_CodePanel.setFlag(SpriteFlag.RelativeToCamera, true)
        F5_CodePanel.setFlag(SpriteFlag.Ghost, true)
        F5_CodePanel.setPosition(80, 60)
        F5_CodePanel.z = 240
    } else {
        F5_CodePanel.setImage(panel)
    }
}

function F5_CloseCodePanel() {
    if (F5_CodePanel != null) {
        sprites.destroy(F5_CodePanel)
        F5_CodePanel = null
    }
    F5_TerminalBusy = false
    // Keypad closes only once; the tile must be re-entered to open it again.
    // Let the player leave safely after a wrong entry or cancellation.
    F5_SafeUntil = game.runtime() + 1800
    controller.moveSprite(mySprite, 70, 70)
}

function F5_SubmitCode() {
    if (!F5_TerminalBusy || game.runtime() < F5_PanelReadyAt) return
    let attempt = ""
    for (let digit of F5_InputDigits) attempt = attempt + digit
    if (attempt == F5_CodeString()) {
        F5_OpenGate(8)
        music.playTone(659, 75)
        music.playTone(988, 100)
        HC_Say(mySprite, "铁门已开", "Iron gate open", 3200)
    } else {
        music.playTone(196, 180)
        F5_CodeFails += 1
        info.changeLifeBy(-1)
        HC_Say(mySprite, "密码错误，扣1血", "Wrong code, -1 HP", 3500)
    }
    F5_CloseCodePanel()
}

// Step onto the existing walkable floor directly before the iron gate.
// Original map: iron door at (8,7)-(8,8); approach tiles at (7,7)-(7,8).
// On-pad state needs a fresh entry before another attempt, preventing repeated hits.
function F5_CheckIronPad() {
    if (!F5_Active || Floor != 5 || F5_IronOpen || F5_TerminalBusy) return
    let pos = mySprite.tilemapLocation()
    let onPad = pos.column == 7 && (pos.row == 7 || pos.row == 8)
    if (!onPad) {
        F5_TerminalArmed = true
        return
    }
    if (!F5_TerminalArmed) return
    F5_TerminalArmed = false
    F5_TerminalBusy = true
    F5_InputDigits = [0, 0, 0, 0]
    F5_InputIndex = 0
    // Never accept held keys carried from the previous game state.
    F5_PanelReadyAt = game.runtime() + 200
    F5_OldA = controller.A.isPressed()
    F5_OldB = controller.B.isPressed()
    F5_LastKeyAt = -500
    F5_OldUp = controller.up.isPressed()
    F5_OldDown = controller.down.isPressed()
    F5_OldLeft = controller.left.isPressed()
    F5_OldRight = controller.right.isPressed()
    mySprite.setVelocity(0, 0)
    controller.moveSprite(mySprite, 0, 0)
    F5_DrawCodePanel()
    HC_Say(mySprite, "←→选位 ↑↓改数\nA确认  B取消", "←→ move  ↑↓ change\nA confirm  B back", 4200)
}

// Gold door at columns 14, rows 7-8. Step onto its approach pad at (13,7/8).
// The gold keycard is still required, but no A press is needed.
// A new entry is required for another prompt; no repeated messages while standing still.
function F5_CheckGoldPad() {
    if (!F5_Active || Floor != 5 || F5_GoldOpen || F5_TerminalBusy) return
    let pos = mySprite.tilemapLocation()
    let onPad = pos.column == 13 && (pos.row == 7 || pos.row == 8)
    if (!onPad) {
        F5_GoldPadArmed = true
        return
    }
    if (!F5_GoldPadArmed) return
    F5_GoldPadArmed = false
    if (F5_HasGold) {
        F5_OpenGate(14)
        F5_SafeUntil = game.runtime() + 1800
        music.playTone(784, 90)
        music.playTone(988, 100)
        HC_Say(mySprite, "金门已开", "Gold gate open", 3200)
    } else {
        HC_Say(mySprite, "需要金卡", "Need gold card", 3200)
    }
}

function F5_ResultIcon(kind: number): Image {
    if (kind == 0) return img`
        . . . . 1 1 . . . .
        . . . 1 5 5 1 . . .
        . . 1 5 5 5 5 1 . .
        . 1 5 5 4 4 5 5 1 .
        1 5 5 4 4 4 4 5 5 1
        . 1 5 5 4 4 5 5 1 .
        . . 1 5 5 5 5 1 . .
        . . . 1 5 5 1 . . .
        . . . . 1 1 . . . .
        . . . . . . . . . .
    `
    else if (kind == 1) return img`
        . . . . 6 6 . . . .
        . . . 6 . . 6 . . .
        . . 6 . . . . 6 . .
        . . 6 . 2 2 . 6 . .
        . . 6 . 2 2 . 6 . .
        . . 6 . . . . 6 . .
        . . . 6 . . 6 . . .
        . . . . 6 6 . . . .
        . . . . 2 2 . . . .
        . . . . . . . . . .
    `
    else if (kind == 2) return img`
        . . 2 . . . . 2 . .
        . . . 2 . . 2 . . .
        . . . . 2 2 . . . .
        . . . . 2 2 . . . .
        . . . . 2 2 . . . .
        . . . . 2 2 . . . .
        . . . 2 . . 2 . . .
        . . 2 . . . . 2 . .
        . . . . . . . . . .
        . . . . . . . . . .
    `
    return img`
        . . . 1 1 1 1 . . .
        . . 1 . . . . 1 . .
        . 1 . . . . . . 1 .
        . 1 . . 5 5 . . 1 .
        . 1 . . 5 5 . . 1 .
        . 1 . . . 5 . . 1 .
        . . 1 . 5 . . 1 . .
        . . . 1 1 1 1 . . .
        . . . . . 5 . . . .
        . . . . 5 5 . . . .
    `
}

// V7.6 minimal result board: icons + numbers, no large Chinese pixel text.
function F5_ResultArt(chinese: boolean): Image {
    let panel = image.create(160, 120)
    panel.fillRect(0, 0, 160, 120, 9)
    panel.drawRect(0, 0, 160, 120, 6)
    panel.drawRect(2, 2, 156, 116, 1)
    panel.fillRect(12, 10, 136, 14, 15)
    panel.fillRect(14, 12, 132, 4, 5)
    for (let i = 0; i < 4; i++) {
        let yy = 34 + i * 18
        panel.fillRect(14, yy, 132, 16, 15)
        panel.drawRect(14, yy, 132, 16, 6)
        panel.drawTransparentImage(F5_ResultIcon(i), 20, yy + 3)
    }
    panel.fillRect(14, 108, 132, 6, 6)
    return panel
}


function F5_PaintResultDigits(panel: Image, value: string, x: number, y: number) {
    let glyphs = [
        "111101101101111", "010110010010111", "111001111100111",
        "111001111001111", "101101111001001", "111100111001111",
        "111100111101111", "111001001001001", "111101111101111",
        "111101111001111"
    ]
    for (let i = 0; i < value.length; i++) {
        let n = value.charCodeAt(i) - 48
        let xx = x + i * 8
        if (n >= 0 && n <= 9) {
            let glyph = glyphs[n]
            for (let yy = 0; yy < 5; yy++) {
                for (let x1 = 0; x1 < 3; x1++) {
                    if (glyph.charAt(yy * 3 + x1) == "1") {
                        panel.fillRect(xx + x1 * 2, y + yy * 2, 2, 2, 5)
                    }
                }
            }
        } else if (value.charAt(i) == ":") {
            panel.fillRect(xx + 3, y + 3, 2, 2, 5)
            panel.fillRect(xx + 3, y + 7, 2, 2, 5)
        } else if (value.charAt(i) == "/") {
            panel.drawLine(xx + 1, y + 9, xx + 6, y, 5)
        }
    }
}

function F5_ShowResults() {
    let panel = F5_ResultArt(HC_Chinese)
    let seconds = Math.idiv(game.runtime() - F5_StartTime, 1000)
    let minutes = Math.idiv(seconds, 60)
    let rest = seconds % 60
    let clock = minutes + ":" + (rest < 10 ? "0" : "") + rest
    F5_PaintResultDigits(panel, F5_Total + "/" + F5_Limit, 106, 39)
    F5_PaintResultDigits(panel, "" + F5_AlarmCount, 106, 57)
    F5_PaintResultDigits(panel, "" + F5_CodeFails, 106, 75)
    F5_PaintResultDigits(panel, clock, 98, 93)
    let screen = sprites.create(panel, SpriteKind.Floor5Result)
    screen.setFlag(SpriteFlag.RelativeToCamera, true)
    screen.setFlag(SpriteFlag.Ghost, true)
    screen.setPosition(80, 60)
    screen.z = 200
    HC_Say(mySprite, "任务完成\nB重新开始", "Mission complete\nB restart", 5000)
}


// A remains available for the final blue vault only.
function F5_Action() {
    if (!F5_Active || F5_Completed || Floor != 5 || F5_TerminalBusy) return
    let pc = mySprite.tilemapLocation().column
    let pr = mySprite.tilemapLocation().row
    if (pc >= 21 && pc <= 22 && pr >= 7 && pr <= 8) {
        if (F5_HasGold && F5_IronOpen && F5_GoldOpen && F5_Total >= F5_Needed) {
            F5_Completed = true
            F5_Active = false
            controller.moveSprite(mySprite, 0, 0)
            mySprite.setVelocity(0, 0)
            music.stopAllSounds()
            music.setVolume(30)
            F5_ShowResults()
            music.play(music.createSong(hex`00ba000408060302001c000c960064006d019001000478002c010000640032000000000a06000506008000a000010c03001c0001dc00690000045e01000400000000000000000000056400010400033100100020000224182000300002201430004100021d11500060000225196000700002a19570008000021e128000a000021d1106001c00010a006400f401640000040000000000000000000000000000000002d00000000800022c300800100002252910001800022c301800200002252920002800022c302800300002252930003800022c30380040000225294000480002313548005000022a2e5000580002313558006000022a2e6000680003313c3568007000022aad7000780002303a78007e00032aad3680009e000525292c30359e009f000224b49f00a10002a333a100a2000222b2a200a30002a131a300a500022030a500a600029fafa600a700021e2ea800a900021dada900aa00029c2caa00ac00021babac00ad00029a2aad00ae000219290250037f7f487f437f7f063b3d3e3b4d3f4f365836432d4f34465b4d5334344343413a344343413a`), music.PlaybackMode.InBackground)
        } else {
            HC_Say(mySprite, "还缺金卡或8件珠宝", "Need gold card or 8 jewels", 3500)
        }
        return
    }
}

// Use the same handler for native button events and an isPressed polling fallback.
// Duplicate callbacks from the same physical keypress are suppressed.
function F5_KeypadArrow(direction: number) {
    if (!F5_TerminalBusy) return
    if (game.runtime() - F5_LastKeyAt < 95) return
    F5_LastKeyAt = game.runtime()
    if (direction == 0) F5_InputIndex = (F5_InputIndex + 3) % 4
    else if (direction == 1) F5_InputIndex = (F5_InputIndex + 1) % 4
    else if (direction == 2) F5_InputDigits[F5_InputIndex] = (F5_InputDigits[F5_InputIndex] + 1) % 10
    else F5_InputDigits[F5_InputIndex] = (F5_InputDigits[F5_InputIndex] + 9) % 10
    F5_DrawCodePanel()
}

game.onUpdateInterval(30, function () {
    let up = controller.up.isPressed()
    let down = controller.down.isPressed()
    let left = controller.left.isPressed()
    let right = controller.right.isPressed()
    let a = controller.A.isPressed()
    let b = controller.B.isPressed()
    if (Floor == 5 && F5_TerminalBusy) {
        if (up && !F5_OldUp) F5_KeypadArrow(2)
        if (down && !F5_OldDown) F5_KeypadArrow(3)
        if (left && !F5_OldLeft) F5_KeypadArrow(0)
        if (right && !F5_OldRight) F5_KeypadArrow(1)
        if (game.runtime() >= F5_PanelReadyAt) {
            if (a && !F5_OldA) F5_SubmitCode()
            else if (b && !F5_OldB) {
                F5_CloseCodePanel()
                HC_Say(mySprite, "已取消", "Cancelled", 2500)
            }
        }
    } else if (Floor == 5 && F5_Completed) {
        if (b && !F5_OldB) game.reset()
    } else if (Floor == 5 && F5_Active) {
        // A also activates the final vault; only handle a fresh press.
        if (a && !F5_OldA) F5_Action()
    }
    F5_OldUp = up
    F5_OldDown = down
    F5_OldLeft = left
    F5_OldRight = right
    F5_OldA = a
    F5_OldB = b
})

// TEST SHORTCUT ONLY. On 1F, hold A then tap B to jump to 5F.
// A/B inside Floor 5 are handled by the polling loop above.
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    if (Floor == 1 && controller.A.isPressed()) GoFloor5()
})

game.onUpdateInterval(120, function () {
    if (Floor == 5 && !F5_Active && !F5_Completed) F5_Initialize()
    if (Floor != 5) F5_Active = false
})
controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
    F5_KeypadArrow(0)
})
controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
    F5_KeypadArrow(1)
})
controller.up.onEvent(ControllerButtonEvent.Pressed, function () {
    F5_KeypadArrow(2)
})
controller.down.onEvent(ControllerButtonEvent.Pressed, function () {
    F5_KeypadArrow(3)
})
game.onUpdateInterval(85, function () {
    if (Floor == 5 && F5_Active) {
        F5_CheckIronPad()
        F5_CheckGoldPad()
        if (!F5_TerminalBusy) {
            F5_MoveCameras()
            F5_Collect()
            F5_Alert()
        }
    }
})
