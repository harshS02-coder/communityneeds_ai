"""
Firestore Database Service
- Text data storage for needs, volunteers, matches
- Real-time listeners for dashboard
- Query and filtering
"""

import firebase_admin
from firebase_admin import credentials, firestore
import os
from typing import Dict, List, Optional
from datetime import datetime

class FirestoreService:
    def __init__(self):
        try:
            # Initialize Firebase Admin SDK
            cred_path = os.getenv("FIREBASE_ADMIN_KEY", "./firebase-admin-key.json")
            if os.path.exists(cred_path):
                cred = credentials.Certificate(cred_path)
                firebase_admin.initialize_app(cred)
            self.db = firestore.client()
        except Exception as e:
            print(f"Firebase init error (local dev OK): {e}")
            self.db = None
    
    def add_need(self, need_data: Dict) -> str:
        """Add a new need to Firestore"""
        if not self.db:
            return "local-need-" + str(datetime.now().timestamp())
        
        try:
            need_data['created_at'] = datetime.now()
            need_data['updated_at'] = datetime.now()
            
            doc_ref = self.db.collection('needs').add(need_data)
            return doc_ref[1].id
        except Exception as e:
            print(f"Error adding need: {e}")
            return None
    
    def get_need(self, need_id: str) -> Optional[Dict]:
        """Get a specific need"""
        if not self.db:
            return None
        
        try:
            doc = self.db.collection('needs').document(need_id).get()
            if doc.exists:
                return {**doc.to_dict(), 'id': doc.id}
            return None
        except Exception as e:
            print(f"Error getting need: {e}")
            return None
    
    def get_all_needs(self, limit: int = 100) -> List[Dict]:
        """Get all needs sorted by urgency"""
        if not self.db:
            return []
        
        try:
            docs = self.db.collection('needs')\
                .order_by('urgency_score', direction=firestore.Query.DESCENDING)\
                .limit(limit)\
                .stream()
            
            return [{**doc.to_dict(), 'id': doc.id} for doc in docs]
        except Exception as e:
            print(f"Error getting needs: {e}")
            return []
    
    def get_urgent_needs(self, urgency_threshold: int = 80, limit: int = 10) -> List[Dict]:
        """Get urgent needs above threshold"""
        if not self.db:
            return []
        
        try:
            docs = self.db.collection('needs')\
                .where('urgency_score', '>=', urgency_threshold)\
                .order_by('urgency_score', direction=firestore.Query.DESCENDING)\
                .limit(limit)\
                .stream()
            
            return [{**doc.to_dict(), 'id': doc.id} for doc in docs]
        except Exception as e:
            print(f"Error getting urgent needs: {e}")
            return []
    
    def update_need(self, need_id: str, need_data: Dict) -> bool:
        """Update a need"""
        if not self.db:
            return True
        
        try:
            need_data['updated_at'] = datetime.now()
            self.db.collection('needs').document(need_id).update(need_data)
            return True
        except Exception as e:
            print(f"Error updating need: {e}")
            return False
    
    def add_volunteer(self, volunteer_data: Dict) -> str:
        """Add a new volunteer"""
        if not self.db:
            return "local-vol-" + str(datetime.now().timestamp())
        
        try:
            volunteer_data['created_at'] = datetime.now()
            volunteer_data['xp_points'] = 0
            volunteer_data['badges'] = []
            
            doc_ref = self.db.collection('volunteers').add(volunteer_data)
            return doc_ref[1].id
        except Exception as e:
            print(f"Error adding volunteer: {e}")
            return None
    
    def get_volunteer(self, volunteer_id: str) -> Optional[Dict]:
        """Get volunteer profile"""
        if not self.db:
            return None
        
        try:
            doc = self.db.collection('volunteers').document(volunteer_id).get()
            if doc.exists:
                return {**doc.to_dict(), 'id': doc.id}
            return None
        except Exception as e:
            print(f"Error getting volunteer: {e}")
            return None
    
    def get_all_volunteers(self, limit: int = 100) -> List[Dict]:
        """Get all volunteers"""
        if not self.db:
            return []
        
        try:
            docs = self.db.collection('volunteers')\
                .order_by('xp_points', direction=firestore.Query.DESCENDING)\
                .limit(limit)\
                .stream()
            
            return [{**doc.to_dict(), 'id': doc.id} for doc in docs]
        except Exception as e:
            print(f"Error getting volunteers: {e}")
            return []
    
    def update_volunteer(self, volunteer_id: str, volunteer_data: Dict) -> bool:
        """Update volunteer profile"""
        if not self.db:
            return True
        
        try:
            volunteer_data['updated_at'] = datetime.now()
            self.db.collection('volunteers').document(volunteer_id).update(volunteer_data)
            return True
        except Exception as e:
            print(f"Error updating volunteer: {e}")
            return False
    
    def add_match(self, match_data: Dict) -> str:
        """Record a volunteer-need match"""
        if not self.db:
            return "local-match-" + str(datetime.now().timestamp())
        
        try:
            match_data['created_at'] = datetime.now()
            match_data['status'] = 'pending'
            
            doc_ref = self.db.collection('matches').add(match_data)
            return doc_ref[1].id
        except Exception as e:
            print(f"Error adding match: {e}")
            return None
    
    def add_impact_log(self, log_data: Dict) -> str:
        """Log volunteer activity/impact"""
        if not self.db:
            return "local-log-" + str(datetime.now().timestamp())
        
        try:
            log_data['created_at'] = datetime.now()
            
            doc_ref = self.db.collection('impact_logs').add(log_data)
            return doc_ref[1].id
        except Exception as e:
            print(f"Error adding impact log: {e}")
            return None
    
    def get_impact_summary(self) -> Dict:
        """Get overall impact metrics from Firestore"""
        if not self.db:
            return {
                "people_helped": 0,
                "tasks_completed": 0,
                "volunteer_hours": 0
            }
        
        try:
            # Get all impact logs and aggregate
            logs = self.db.collection('impact_logs').stream()
            
            total_people = 0
            total_hours = 0
            completed_tasks = 0
            
            for log in logs:
                data = log.to_dict()
                total_people += data.get('people_affected', 0)
                total_hours += data.get('hours_spent', 0)
                if data.get('status') == 'completed':
                    completed_tasks += 1
            
            return {
                "people_helped": total_people,
                "tasks_completed": completed_tasks,
                "volunteer_hours": total_hours
            }
        except Exception as e:
            print(f"Error getting impact summary: {e}")
            return {}

# Singleton instance
firestore_service = FirestoreService()
