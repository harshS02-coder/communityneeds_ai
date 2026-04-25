"""
Cloudinary Integration
- Image upload and storage
- OCR via Cloudinary image analysis
- Automatic transformations
"""

import cloudinary
import cloudinary.uploader
from cloudinary.utils import cloudinary_url
import os
from typing import Dict, List
import requests
import json
from dotenv import load_dotenv

# Load environment variables before configuring Cloudinary
load_dotenv()

# Initialize Cloudinary
cloudinary.config(
    cloud_name=os.getenv("NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME"),
    api_key=os.getenv("CLOUDINARY_API_KEY"),
    api_secret=os.getenv("CLOUDINARY_API_SECRET")
)

class CloudinaryService:
    def __init__(self):
        self.cloud_name = os.getenv("NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME")
        self.api_key = os.getenv("CLOUDINARY_API_KEY")
        self.api_secret = os.getenv("CLOUDINARY_API_SECRET")
        # Re-configure cloudinary with loaded credentials
        cloudinary.config(
            cloud_name=self.cloud_name,
            api_key=self.api_key,
            api_secret=self.api_secret
        )
    
    def upload_image(self, file_path: str, folder: str = "community-needs") -> Dict:
        """Upload image to Cloudinary and return URL"""
        try:
            result = cloudinary.uploader.upload(
                file_path,
                folder=folder,
                resource_type="auto",
                tags=["community-needs"]
            )
            return {
                "success": True,
                "url": result['secure_url'],
                "public_id": result['public_id'],
                "format": result['format']
            }
        except Exception as e:
            return {
                "success": False,
                "error": str(e)
            }
    
    def upload_from_bytes(self, file_bytes: bytes, filename: str, folder: str = "community-needs") -> Dict:
        """Upload image from bytes to Cloudinary"""
        try:
            result = cloudinary.uploader.upload(
                file_bytes,
                folder=folder,
                resource_type="auto",
                tags=["community-needs"],
                filename_override=filename
            )
            return {
                "success": True,
                "url": result['secure_url'],
                "public_id": result['public_id'],
                "format": result['format']
            }
        except Exception as e:
            return {
                "success": False,
                "error": str(e)
            }
    
    def get_image_text(self, public_id: str) -> str:
        """Extract text from image using Cloudinary OCR (via Google Vision integration)"""
        # Note: This uses Cloudinary's text detection capabilities
        # For advanced OCR, we'll use Google Cloud Vision separately
        try:
            # Cloudinary provides OCR through the ocr parameter in upload
            # For existing images, we use the API
            url = f"https://api.cloudinary.com/v1_1/{self.cloud_name}/image/text"
            
            response = requests.post(
                url,
                auth=(self.api_key, self.api_secret),
                data={"public_id": public_id}
            )
            
            if response.status_code == 200:
                return response.json().get("info", {}).get("ocr_data", "")
            return ""
        except Exception as e:
            print(f"Cloudinary OCR error: {e}")
            return ""
    
    def delete_image(self, public_id: str) -> bool:
        """Delete image from Cloudinary"""
        try:
            cloudinary.uploader.destroy(public_id)
            return True
        except Exception as e:
            print(f"Error deleting image: {e}")
            return False
    
    def get_image_url(self, public_id: str, transformations: List[str] = None) -> str:
        """Get optimized image URL with optional transformations"""
        url, options = cloudinary_url(
            public_id,
            width=800,
            height=600,
            crop="fill",
            quality="auto",
            fetch_format="auto"
        )
        return url
    
    def upload_with_ocr(self, file_path: str, folder: str = "surveys") -> Dict:
        """Upload survey image and trigger OCR"""
        try:
            # Upload with OCR detection enabled
            result = cloudinary.uploader.upload(
                file_path,
                folder=folder,
                resource_type="auto",
                tags=["survey", "ocr"],
                detection="ocr"  # Enable OCR detection
            )
            
            return {
                "success": True,
                "url": result['secure_url'],
                "public_id": result['public_id'],
                "ocr_data": result.get("info", {}).get("detection", {})
            }
        except Exception as e:
            return {
                "success": False,
                "error": str(e)
            }

# Singleton instance
cloudinary_service = CloudinaryService()
