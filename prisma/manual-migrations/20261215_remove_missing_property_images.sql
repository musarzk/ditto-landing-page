-- Remove only image rows whose local files are not present in public/images.
-- Existing property images and all other image records are preserved.
DELETE FROM public."PropertyImage"
WHERE "imageUrl" IN (
  '/images/dittoville-Images/dittovillekaura2.png',
  '/images/dittoville-Images/dittovilleguzape2.png',
  '/images/dittoville-Images/dittovillegarden2.svg',
  '/images/dittoville-Images/gidanhutu2.png'
);
