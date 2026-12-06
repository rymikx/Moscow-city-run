import sys
from PIL import Image
def sheet(ids,out,mode='close',cols=2,w=480,h=300):
    ims=[Image.open(f't2_{i}_{mode}.png').resize((w,h)) for i in ids]
    rows=(len(ims)+cols-1)//cols;W=Image.new('RGB',(w*cols,h*rows))
    for k,im in enumerate(ims):W.paste(im,((k%cols)*w,(k//cols)*h))
    W.save(out)
ids=sys.argv[2].split(',');sheet(ids,sys.argv[1],sys.argv[3] if len(sys.argv)>3 else 'close')
