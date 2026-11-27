// 自动生成的代码。请勿编辑。
namespace myTiles {
    //% fixedInstance jres blockIdentity=images._tile
    export const transparency16 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile1 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile2 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile4 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile6 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile7 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile8 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile9 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile10 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile11 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile12 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile3 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile5 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile13 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile14 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile15 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile16 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile17 = image.ofBuffer(hex``);
    //% fixedInstance jres blockIdentity=images._tile
    export const tile18 = image.ofBuffer(hex``);

    helpers._registerFactory("tilemap", function(name: string) {
        switch(helpers.stringTrim(name)) {
            case "level1":
            case "level1":return tiles.createTilemap(hex`0a0008000101010101010101010101020202020202020201010202020202020101010102020202020203030101020202020202030301010202020202020101010102020202020202020101010101010101010101`, img`
2 2 2 2 2 2 2 2 2 2 
2 . . . . . . . . 2 
2 . . . . . . 2 2 2 
2 . . . . . . . . 2 
2 . . . . . . . . 2 
2 . . . . . . 2 2 2 
2 . . . . . . . . 2 
2 2 2 2 2 2 2 2 2 2 
`, [myTiles.transparency16,sprites.dungeon.floorLight0,sprites.dungeon.darkGroundCenter,sprites.dungeon.doorLockedEast], TileScale.Sixteen);
            case "level3":
            case "level3":return tiles.createTilemap(hex`14001000010101010b0101010101010b0101010101010101010505050c040510110f050c05050505010508010105040a0c04050c010c010c0508050501050601010505050c04050c010c010c0906090505050701010508090c04050c010c010c0505050505050901010505050c04050c010c010c0505050501050601010101050c04050c010c10120104050501010101010303050c02060c010c0c010505010505030301010303050d13110e100e0c04050501050503030101010105050405050c010c05040405050101010101050505050405050c010c05050505050105080101050608050405050c010c05050505050505060101050505050405050c010c05070909050505090101050706050405050c010c05050605050105060101050505050405050d110e0505050505010507010101010101010101010101010101010101010101`, img`
2222.222222.22222222
2....2..........2.22
2.22.2..2.2..2..2.22
2....2..2.2.222...22
2.22.2..2.2.......22
2....2..2.2.....2.22
222..2..2...22..2222
2.....2.2..2..2....2
2..........2..2....2
222..2...2..22..2222
2....2...2......2.22
2.22.2...2........22
2....2...2..222...22
2.22.2...2...2..2.22
2....2..........2.22
22222222222222222222
`, [myTiles.transparency16,sprites.dungeon.floorLight0,myTiles.tile1,sprites.dungeon.doorLockedEast,sprites.dungeon.floorLight1,sprites.dungeon.darkGroundCenter,sprites.dungeon.floorLightMoss,sprites.dungeon.floorLight3,sprites.dungeon.floorLight5,sprites.dungeon.floorLight4,sprites.dungeon.floorLight2,sprites.dungeon.doorClosedNorth,myTiles.tile4,myTiles.tile6,myTiles.tile7,myTiles.tile8,myTiles.tile9,myTiles.tile10,myTiles.tile11,myTiles.tile12], TileScale.Sixteen);
            case "level2":
            case "level2":return tiles.createTilemap(hex`140010000101010101010101010101010101010101010101010605040401050404040501040405010405060101050404040104040404040404040501040505010104040404010404050404040404050104040401010404040401050404040501040405010404040101040404040105040404040104040401040404010101010707010504050404010404040104010101010202030701050404040401040404040402020101020203070104040404050104040404040202010101010707010404040405010404040104010101010404040401040404040501040405010404040101040404040105040504050104040501040505010105050504040404050405010404050104050501010505050404040405040501050404010405050101060505040105040404050105040501040506010101010101010101010101010101010101010101`, img`
22222222222222222222
222..22...22..22.222
22...2........22.222
2....2..2.....22...2
2....22...22..22...2
2....22....2...2...2
222..22.2..2...2.222
2..2.22....2.......2
2..2.2....22.......2
222..2....22...2.222
2....2....22..22...2
2....22.2.22..22.222
2222....2.22..22.222
2222....2.222..2.222
2222.22...222.22.222
22222222222222222222
`, [myTiles.transparency16,sprites.dungeon.floorLight0,sprites.dungeon.doorLockedEast,sprites.dungeon.stairSouth,sprites.dungeon.darkGroundCenter,sprites.dungeon.stairLadder,sprites.castle.saplingPine,myTiles.tile1], TileScale.Sixteen);
            case "level4":
            case "level4":return tiles.createTilemap(hex`14001000010101010101010106010103010101010101011d011c1c060404010a19040504040104040509190101040404040404040404040404040404010804010104040404040404040404040404040404040401011c040104040109040405090401040401090406011c1c05040401081904010819010404010819010101010604040101050501010501040405010101010202040404040404041904190104040402020101020204040404040404040419010404040202010707070707070707010101010501040406010101071a0d110d111007091901091905040401091901070e04090c170f070804010804010404010804010715200b04190f1b1e0404040404040404040401070e040818160f1b1e0404040404040405090401071f1413141312070a19010a19010404010819010707070707070707010101010101010101010101`, img`
22222222222.22222222
2222..22..2..2..2222
2...............22.2
2..................2
22.2..2...22.2..22.2
2222..222.22.2..22.2
2222..22222222..2222
2............2.....2
2............2.....2
22222222222222..2222
2......22.22.2..22.2
2..2...22.22.2..22.2
2..2...2...........2
2......2........22.2
2......22.2222..22.2
22222222222222222222
`, [myTiles.transparency16,sprites.dungeon.floorLight0,sprites.dungeon.doorLockedEast,sprites.dungeon.doorClosedNorth,sprites.dungeon.darkGroundCenter,sprites.dungeon.floorLight1,sprites.dungeon.floorLightMoss,sprites.dungeon.floorDark0,myTiles.tile3,myTiles.tile5,myTiles.tile13,myTiles.tile14,sprites.dungeon.purpleInnerNorthWest,sprites.dungeon.purpleOuterNorth0,sprites.dungeon.purpleOuterWest1,sprites.dungeon.purpleOuterEast0,sprites.dungeon.purpleOuterNorthEast,sprites.dungeon.purpleOuterNorth1,sprites.dungeon.purpleOuterSouthWest,sprites.dungeon.purpleOuterSouth1,sprites.dungeon.purpleOuterSouth0,sprites.dungeon.purpleOuterWest0,sprites.dungeon.purpleInnerSouthEast,sprites.dungeon.purpleInnerNorthEast,sprites.dungeon.purpleInnerSouthWest,sprites.dungeon.stairLadder,sprites.dungeon.purpleOuterNorthWest,sprites.dungeon.stairSouth,sprites.dungeon.chestOpen,sprites.dungeon.floorLight3,myTiles.tile1,sprites.dungeon.purpleOuterSouthEast,myTiles.tile15], TileScale.Sixteen);
            case "level5":
            case "level5":return tiles.createTilemap(hex`18001000010101010101090101010109010101010901010101010101010305030503050305030503050305030503050305030101010505050505050505050505050505050505050505050101020305050505050505050505050505050505050505030201010505050501020101010101010101010201010505050101010305050501050501030303030301030303010505030101010101050501050501030505050301030503010505010101010404050501050506050503050508050503010505070701010404050501050506050503050508050503010505070701010101010105050501030505050301030503010505010101010305030505050501030303030301030303010505030101010505050505010101010102010101010101010505050101020305050501050505050505050505050505050505030201010505050505050505050505050505050505050505050101010305030503050305030503050305030503050305030101010101010101090101010109010101010901010101010101`, img`
222222222222222222222222
2.....................22
2.....................22
2.....................22
2....22222222222222...22
2....2..2.....2...2...22
222..2..2.....2...2..222
2....2..2.....2...2....2
2....2..2.....2...2....2
22222...2.....2...2..222
2.......2.....2...2...22
2.....2222222222222...22
2....2................22
2.....................22
2.....................22
222222222222222222222222
`, [myTiles.transparency16,sprites.dungeon.floorLight0,myTiles.tile16,myTiles.tile13,sprites.dungeon.doorLockedEast,sprites.dungeon.darkGroundCenter,sprites.dungeon.stairSouth,sprites.dungeon.collectibleInsignia,myTiles.tile17,myTiles.tile18], TileScale.Sixteen);
        }
        return null;
    })

    helpers._registerFactory("tile", function(name: string) {
        switch(helpers.stringTrim(name)) {
            case "transparency16":return transparency16;
            case "myTile":
            case "tile1":return tile1;
            case "myTile0":
            case "tile2":return tile2;
            case "myTile2":
            case "tile4":return tile4;
            case "myTile4":
            case "tile6":return tile6;
            case "myTile5":
            case "tile7":return tile7;
            case "myTile6":
            case "tile8":return tile8;
            case "myTile7":
            case "tile9":return tile9;
            case "myTile8":
            case "tile10":return tile10;
            case "myTile9":
            case "tile11":return tile11;
            case "myTile10":
            case "tile12":return tile12;
            case "myTile1":
            case "tile3":return tile3;
            case "myTile3":
            case "tile5":return tile5;
            case "myTile11":
            case "tile13":return tile13;
            case "myTile12":
            case "tile14":return tile14;
            case "myTile13":
            case "tile15":return tile15;
            case "myTile14":
            case "tile16":return tile16;
            case "myTile15":
            case "tile17":return tile17;
            case "myTile16":
            case "tile18":return tile18;
        }
        return null;
    })

}
// 自动生成的代码。请勿编辑。
