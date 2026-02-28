# AdoraBomber Sprite Guide

## Plane Sprite Specifications

### Recommended Dimensions
- **Size**: 64x64 pixels (or 128x128 for higher resolution)
- **Format**: PNG with transparent background
- **Orientation**: Facing UP (top of screen) since plane flies overhead

### Design Guidelines

**Style Suggestions:**
- Top-down view of a bomber plane
- Clear silhouette that reads well at small size
- Bright, contrasting colors (the background is sky blue #87CEEB)
- Cute/cartoony style to match the adorable animals

**AI Generation Prompt Example:**
```
"Top-down pixel art bomber plane sprite, cute cartoon style, 
64x64 pixels, transparent background, facing upward, 
bright colors, game asset"
```

### File Location
Save your generated sprite as:
```
/assets/plane.png
```

### How to Integrate Your Sprite

Once you have your plane sprite:

1. **Save the file** to `/assets/plane.png`
2. The code will automatically load and use it
3. **Restart the dev server** if it doesn't hot-reload

The game is already set up to:
- Load the sprite during the preload phase
- Use it for the player plane
- Handle proper collision bounds
- Scale it appropriately if needed

### Current Placeholder
Right now the plane is a **blue triangle** generated programmatically. Your custom sprite will replace this automatically when you add the PNG file.

---

## Future Sprites (Optional)

If you want to replace other game elements later:

### Bomb Sprite
- **Size**: 32x32 pixels
- **File**: `/assets/bomb.png`
- **Style**: Cartoon bomb or missile

### Animal Sprites
- Currently using emojis (🐰🐿️🐹🐭🐻🦊🐨)
- Can be replaced with custom sprites if desired
- **Size**: 48x48 pixels each
- **Files**: `/assets/bunny.png`, `/assets/squirrel.png`, etc.

### Explosion Effect
- Currently using 💥 emoji
- **Size**: 64x64 pixels
- **File**: `/assets/explosion.png`
- Could be an animated sprite sheet

---

## Testing Your Sprites

After adding your sprite:
1. Check that it appears in the game
2. Verify the size looks good (adjust scale in code if needed)
3. Test that collision detection still works properly
4. Make sure it's visible against the sky blue background
