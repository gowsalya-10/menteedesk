try:
    from .detector import YOLODetector, CLASS_MAPPING
    from .tracker import ObjectTracker, SurvivorState
    from .risk_engine import RiskEngine
    from .video_processor import VideoProcessor
    from .model_manager import ModelManager, model_manager
    from .schemas import (
        BBox,
        DetectionResult,
        TrackedTarget,
        SurvivorRisk,
        HazardInfo,
        AIProgressUpdate,
        ModelHealthResponse
    )
except Exception:  # pragma: no cover - optional AI stack may be absent
    YOLODetector = None
    CLASS_MAPPING = {}
    ObjectTracker = None
    SurvivorState = None
    RiskEngine = None
    VideoProcessor = None
    ModelManager = None
    model_manager = None
    BBox = None
    DetectionResult = None
    TrackedTarget = None
    SurvivorRisk = None
    HazardInfo = None
    AIProgressUpdate = None
    ModelHealthResponse = None

__all__ = [
    "YOLODetector",
    "CLASS_MAPPING",
    "ObjectTracker",
    "SurvivorState",
    "RiskEngine",
    "VideoProcessor",
    "ModelManager",
    "model_manager",
    "BBox",
    "DetectionResult",
    "TrackedTarget",
    "SurvivorRisk",
    "HazardInfo",
    "AIProgressUpdate",
    "ModelHealthResponse"
]
