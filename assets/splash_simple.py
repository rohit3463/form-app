import struct, zlib
w,h,c=1284,2778,(74,144,226)
png=b'\x89PNG\r\n\x1a\n'
ihdr=struct.pack('>IIBBBBB',w,h,8,2,0,0,0)
png+=struct.pack('>I',13)+b'IHDR'+ihdr+struct.pack('>I',zlib.crc32(b'IHDR'+ihdr)&0xffffffff)
raw=b''.join([b'\x00'+bytes(c)*w for _ in range(h)])
comp=zlib.compress(raw,9)
png+=struct.pack('>I',len(comp))+b'IDAT'+comp+struct.pack('>I',zlib.crc32(b'IDAT'+comp)&0xffffffff)
png+=struct.pack('>I',0)+b'IEND'+struct.pack('>I',zlib.crc32(b'IEND')&0xffffffff)
open('splash.png','wb').write(png)
print('Done')
