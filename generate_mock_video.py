import cv2
import numpy as np
import sys
import os

def generate_video(image_path, style, output_path):
    img = cv2.imread(image_path)
    if img is None:
        print("Error: Could not load image")
        sys.exit(1)
    
    height, width, layers = img.shape
    target_width = 800
    target_height = int(height * (target_width / width))
    target_width = target_width - (target_width % 2)
    target_height = target_height - (target_height % 2)
    
    img = cv2.resize(img, (target_width, target_height))
    
    # 偵測是否有人臉 (人物)
    face_cascade = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_frontalface_default.xml')
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    faces = face_cascade.detectMultiScale(gray, 1.1, 4)
    has_person = len(faces) > 0
    
    fps = 24
    duration = 8
    frames = fps * duration
    
    fourcc = cv2.VideoWriter_fourcc(*'mp4v') 
    out = cv2.VideoWriter(output_path, fourcc, fps, (target_width, target_height))
    
    if not out.isOpened():
        print("Error: Could not open VideoWriter")
        sys.exit(1)
        
    for i in range(frames):
        frame = img.copy()
        progress = i / frames
        
        # 若為人物即讓人動起來 (If person, make them move - simulated breathing/bobbing)
        if has_person:
            # 簡單的上下浮動與微縮放來模擬人物動態
            bob_offset = int(np.sin(progress * np.pi * 4) * 10) # 上下浮動 10 px
            M = np.float32([[1, 0, 0], [0, 1, bob_offset]])
            frame = cv2.warpAffine(frame, M, (target_width, target_height))
            
            # 對偵測到的臉部做微微的放大縮小模擬呼吸/頭部動作
            for (x, y, w, h) in faces:
                face_center_x, face_center_y = float(x + w//2), float(y + h//2)
                scale = float(1.0 + np.sin(progress * np.pi * 4) * 0.05)
                M_scale = cv2.getRotationMatrix2D((face_center_x, face_center_y), 0, scale)
                frame = cv2.warpAffine(frame, M_scale, (target_width, target_height), borderMode=cv2.BORDER_REPLICATE)
        
        # 鏡頭由遠到近 (Zoom from far to near)
        # progress goes from 0.0 to 1.0
        # Zoom factor goes from 1.0 (far) to 1.5 (near)
        zoom_factor = 1.0 + (progress * 0.5)
        cx, cy = target_width // 2, target_height // 2
        h, w = int(target_height / zoom_factor), int(target_width / zoom_factor)
        y1, y2 = cy - h//2, cy + h//2
        x1, x2 = cx - w//2, cx + w//2
        cropped = frame[y1:y2, x1:x2]
        frame = cv2.resize(cropped, (target_width, target_height))
        
        # 依所選的風格介紹商品
        text = ""
        color = (255, 255, 255) # BGR
        
        if style == 'cinematic':
            # Cinematic style: add black bars, classic font
            bar_height = int(target_height * 0.1)
            cv2.rectangle(frame, (0, 0), (target_width, bar_height), (0,0,0), -1)
            cv2.rectangle(frame, (0, target_height - bar_height), (target_width, target_height), (0,0,0), -1)
            text = "Epic Cinematic Masterpiece"
            color = (220, 220, 220)
        elif style == 'dynamic':
            # Dynamic style: fast action text
            text = "Ultra Dynamic Performance!"
            color = (0, 255, 255) # Yellow
        elif style == 'elegant':
            text = "Premium Elegant Quality"
            color = (200, 200, 255) # Light pink/gold
        elif style == 'cyberpunk':
            # Cyberpunk style: color shift
            hsv = cv2.cvtColor(frame, cv2.COLOR_BGR2HSV)
            hsv[:,:,0] = (hsv[:,:,0] + progress * 60) % 180
            frame = cv2.cvtColor(hsv, cv2.COLOR_HSV2BGR)
            text = "Futuristic Cyberpunk Gear"
            color = (255, 0, 255) # Magenta
        elif style == 'minimalist':
            text = "Simple Minimalist Design"
            color = (255, 255, 255)
        else:
            text = f"Introducing {style} product"
            
        # Draw text at the center
        font = cv2.FONT_HERSHEY_SIMPLEX
        font_scale = 1.2
        thickness = 3
        text_size = cv2.getTextSize(text, font, font_scale, thickness)[0]
        text_x = (target_width - text_size[0]) // 2
        text_y = target_height - 100
        
        # Draw outline for better visibility
        cv2.putText(frame, text, (text_x, text_y), font, font_scale, (0, 0, 0), thickness + 2)
        cv2.putText(frame, text, (text_x, text_y), font, font_scale, color, thickness)
            
        out.write(frame)
        
    out.release()
    print(f"Video saved to {output_path}")

if __name__ == "__main__":
    if len(sys.argv) < 4:
        print("Usage: python generate_mock_video.py <image_path> <style> <output_path>")
        sys.exit(1)
        
    generate_video(sys.argv[1], sys.argv[2], sys.argv[3])