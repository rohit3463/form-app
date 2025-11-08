#!/usr/bin/env python3
"""Generate placeholder icon for the app"""

import os
import struct
import zlib

try:
    from PIL import Image, ImageDraw, ImageFont
    
    # Create a 1024x1024 icon with blue background
    size = 1024
    img = Image.new('RGB', (size, size), color='#4A90E2')
    draw = ImageDraw.Draw(img)
    
    # Draw a simple form icon (rectangle with lines)
    margin = size // 4
    
    # Draw outer rectangle (paper)
    draw.rectangle(
        [(margin, margin), (size - margin, size - margin)],
        fill='white',
        outline='#2E5C8A',
        width=8
    )
    
    # Draw lines (form fields)
    line_margin = margin + 80
    line_spacing = 100
    for i in range(5):
        y = line_margin + (i * line_spacing)
        draw.rectangle(
            [(line_margin, y), (size - line_margin, y + 30)],
            fill='#E8F0F8'
        )
    
    # Save the icon
    assets_dir = os.path.join(os.path.dirname(__file__), 'assets')
    os.makedirs(assets_dir, exist_ok=True)
    
    # Save icon.png
    img.save(os.path.join(assets_dir, 'icon.png'))
    
    # Save favicon.png (smaller version)
    favicon = img.resize((48, 48), Image.Resampling.LANCZOS)
    favicon.save(os.path.join(assets_dir, 'favicon.png'))
    
    print("✓ Created icon.png and favicon.png")
    
except ImportError:
    # Fallback: create a minimal PNG without PIL
    print("PIL not installed. Creating minimal icons...")
    import struct
    import zlib
    
    def create_simple_png(width, height, rgb):
        """Create a simple solid color PNG"""
        # PNG signature
        png = b'\x89PNG\r\n\x1a\n'
        
        # IHDR chunk
        ihdr = struct.pack('>IIBBBBB', width, height, 8, 2, 0, 0, 0)
        png += struct.pack('>I', 13)  # chunk length
        png += b'IHDR' + ihdr
        png += struct.pack('>I', zlib.crc32(b'IHDR' + ihdr) & 0xffffffff)
        
        # IDAT chunk (image data)
        raw_data = b''
        for y in range(height):
            raw_data += b'\x00'  # filter type
            raw_data += (bytes([rgb[0], rgb[1], rgb[2]]) * width)
        
        compressed = zlib.compress(raw_data, 9)
        png += struct.pack('>I', len(compressed))
        png += b'IDAT' + compressed
        png += struct.pack('>I', zlib.crc32(b'IDAT' + compressed) & 0xffffffff)
        
        # IEND chunk
        png += struct.pack('>I', 0)
        png += b'IEND'
        png += struct.pack('>I', zlib.crc32(b'IEND') & 0xffffffff)
        
        return png
    
    assets_dir = os.path.join(os.path.dirname(__file__), 'assets')
    os.makedirs(assets_dir, exist_ok=True)
    
    # Create icon.png (1024x1024, blue #4A90E2)
    icon_png = create_simple_png(1024, 1024, (74, 144, 226))
    with open(os.path.join(assets_dir, 'icon.png'), 'wb') as f:
        f.write(icon_png)
    
    # Create favicon.png (48x48, blue #4A90E2)
    favicon_png = create_simple_png(48, 48, (74, 144, 226))
    with open(os.path.join(assets_dir, 'favicon.png'), 'wb') as f:
        f.write(favicon_png)
    
    print("✓ Created icon.png and favicon.png (solid color)")
