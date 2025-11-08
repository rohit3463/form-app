#!/usr/bin/env python3
"""Generate splash screen for the app"""

import os
import struct
import zlib

def create_simple_png(width, height, rgb):
    """Create a simple solid color PNG"""
    # PNG signature
    png = b'\x89PNG\r\n\x1a\n'
    
    # IHDR chunk
    ihdr = struct.pack('>IIBBBBB', width, height, 8, 2, 0, 0, 0)
    png += struct.pack('>I', 13)
    png += b'IHDR' + ihdr
    png += struct.pack('>I', zlib.crc32(b'IHDR' + ihdr) & 0xffffffff)
    
    # IDAT chunk (image data) - solid color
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

# Create splash.png (1284x2778 - solid blue)
splash_png = create_simple_png(1284, 2778, (74, 144, 226))
with open(os.path.join(assets_dir, 'splash.png'), 'wb') as f:
    f.write(splash_png)

print("✓ Created splash.png (1284x2778)")
