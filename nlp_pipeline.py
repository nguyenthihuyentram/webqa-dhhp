import json
import re
from pathlib import Path

import numpy as np
import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, classification_report, f1_score, precision_score, recall_score
from sklearn.model_selection import train_test_split
from sklearn.naive_bayes import MultinomialNB
from sklearn.pipeline import Pipeline
from sklearn.svm import LinearSVC


def clean_vietnamese_text(text: str) -> str:
    text = str(text).lower()
    text = re.sub(r"[^\w\sàáảãạăắằẳẵặâấầẩẫậèéẻẽẹêếềểễệìíỉĩịòóỏõọôốồổỗộơớờởỡợùúủũụưứừửữựỳýỷỹỵđ-]", " ", text)
    text = re.sub(r"\s+", " ", text).strip()
    return text


def get_sample_dataset() -> pd.DataFrame:
    # Dữ liệu mẫu mở rộng cho 6 tiêu chí AUN-QA (ưu tiên dùng dataset_qms.csv nếu có)
    rows = [
        ("Quyết định ban hành sứ mạng tầm nhìn và chuẩn đầu ra chương trình đào tạo", "TC-01"),
        ("Báo cáo rà soát chuẩn đầu ra PLO đáp ứng nhu cầu thị trường lao động", "TC-01"),
        ("Thông báo công khai chuẩn đầu ra và mục tiêu chất lượng trên website", "TC-01"),
        ("Biên bản hội thảo tham vấn doanh nghiệp cựu sinh viên về chuẩn đầu ra", "TC-01"),
        ("Đề cương chi tiết học phần và ma trận liên kết CLO với PLO", "TC-02"),
        ("Cấu trúc chương trình đào tạo và danh mục học phần tự chọn bắt buộc", "TC-02"),
        ("Biên bản hội đồng thẩm định cập nhật chương trình đào tạo định kỳ", "TC-02"),
        ("Kế hoạch thiết kế học phần tích hợp kỹ năng thực hành và thực tập", "TC-02"),
        ("Kế hoạch đổi mới phương pháp giảng dạy lấy người học làm trung tâm", "TC-03"),
        ("Quy định đánh giá kết quả học tập và rubrics chấm điểm học phần", "TC-03"),
        ("Báo cáo phân tích phổ điểm và tỷ lệ sinh viên đạt chuẩn đầu ra học phần", "TC-03"),
        ("Minh chứng kiểm tra chéo đề thi đáp án và công tác khảo thí học phần", "TC-03"),
        ("Danh sách giảng viên cơ hữu trình độ tiến sĩ và kế hoạch bồi dưỡng", "TC-04"),
        ("Quy định đánh giá giờ giảng và hiệu quả công tác của giảng viên", "TC-04"),
        ("Kế hoạch tuyển dụng và phát triển đội ngũ giảng viên đáp ứng quy mô", "TC-04"),
        ("Báo cáo hoạt động nghiên cứu khoa học và sinh hoạt chuyên môn của giảng viên", "TC-04"),
        ("Danh mục phòng thực hành thí nghiệm học liệu số và thư viện phục vụ đào tạo", "TC-05"),
        ("Báo cáo khảo sát mức độ hài lòng của sinh viên về dịch vụ hỗ trợ", "TC-05"),
        ("Quy chế tư vấn học tập hỗ trợ sinh viên nghiên cứu khoa học và việc làm", "TC-05"),
        ("Báo cáo bảo trì cơ sở vật chất hạ tầng mạng và học liệu điện tử", "TC-05"),
        ("Kế hoạch cải tiến chất lượng theo chu trình PDCA sau tự đánh giá", "TC-06"),
        ("Báo cáo giám sát khắc phục tồn tại sau khảo sát các bên liên quan", "TC-06"),
        ("Tổng hợp minh chứng cải tiến liên tục và cập nhật hệ thống đảm bảo chất lượng", "TC-06"),
        ("Báo cáo đánh giá hiệu quả các hành động cải tiến sau kỳ kiểm định", "TC-06"),
    ]

    expanded = []
    prefixes = [
        "Tài liệu minh chứng năm học 2025-2026: ",
        "Biên bản và hồ sơ lưu trữ đơn vị: ",
        "Báo cáo tổng hợp phục vụ kiểm định chất lượng: ",
        "Văn bản triển khai tại Trường Đại học Hải Phòng: ",
    ]
    for text, label in rows:
        expanded.append({"text": text, "label": label})
        for p in prefixes:
            expanded.append({"text": p + text, "label": label})
    return pd.DataFrame(expanded)


def evaluate_model(y_true, y_pred, model_name: str) -> dict:
    return {
        "model": model_name,
        "accuracy": round(float(accuracy_score(y_true, y_pred)) * 100, 2),
        "precision_macro": round(float(precision_score(y_true, y_pred, average="macro", zero_division=0)) * 100, 2),
        "recall_macro": round(float(recall_score(y_true, y_pred, average="macro", zero_division=0)) * 100, 2),
        "f1_macro": round(float(f1_score(y_true, y_pred, average="macro", zero_division=0)) * 100, 2),
        "f1_weighted": round(float(f1_score(y_true, y_pred, average="weighted", zero_division=0)) * 100, 2),
    }


def main():
    csv_path = Path("dataset_qms.csv")
    if csv_path.exists():
        df = pd.read_csv(csv_path)
    else:
        df = get_sample_dataset()

    df = df.dropna(subset=["text", "label"]).copy()
    df["clean_text"] = df["text"].apply(clean_vietnamese_text)

    stratify_col = df["label"] if df["label"].value_counts().min() >= 2 else None
    X_train, X_test, y_train, y_test = train_test_split(
        df["clean_text"], df["label"], test_size=0.25, random_state=42, stratify=stratify_col
    )

    # 1. Mô hình cơ sở: TF-IDF + Logistic Regression
    tfidf_lr = Pipeline([
        ("tfidf", TfidfVectorizer(ngram_range=(1, 2), max_features=4000)),
        ("clf", LogisticRegression(max_iter=1000)),
    ])
    tfidf_lr.fit(X_train, y_train)
    pred_lr = tfidf_lr.predict(X_test)
    metrics_lr = evaluate_model(y_test, pred_lr, "TF-IDF + Logistic Regression (Baseline)")

    # 2. Mô hình đối chiếu 1: TF-IDF + LinearSVC
    tfidf_svc = Pipeline([
        ("tfidf", TfidfVectorizer(ngram_range=(1, 2), max_features=4000)),
        ("clf", LinearSVC(class_weight="balanced")),
    ])
    tfidf_svc.fit(X_train, y_train)
    pred_svc = tfidf_svc.predict(X_test)
    metrics_svc = evaluate_model(y_test, pred_svc, "TF-IDF + LinearSVC")

    # 3. Mô hình đối chiếu 2: TF-IDF + MultinomialNB
    tfidf_nb = Pipeline([
        ("tfidf", TfidfVectorizer(ngram_range=(1, 2), max_features=4000)),
        ("clf", MultinomialNB()),
    ])
    tfidf_nb.fit(X_train, y_train)
    pred_nb = tfidf_nb.predict(X_test)
    metrics_nb = evaluate_model(y_test, pred_nb, "TF-IDF + MultinomialNB")

    results = [metrics_lr, metrics_svc, metrics_nb]

    print("=== KẾT QUẢ ĐÁNH GIÁ MÔ HÌNH PHÂN LOẠI MINH CHỨNG ===")
    for m in results:
        print(m)

    print("\n--- Chi tiết phân lớp (TF-IDF + LinearSVC) ---")
    print(classification_report(y_test, pred_svc, zero_division=0))

    sample_queries = [
        "Đề cương chi tiết học phần lập trình hướng đối tượng và chuẩn đầu ra CLO",
        "Kế hoạch khắc phục điểm yếu sau đánh giá ngoài và theo dõi tiến độ cải tiến",
        "Báo cáo khảo sát mức độ hài lòng của sinh viên về thư viện và phòng máy",
    ]
    predictions_preview = []
    for q in sample_queries:
        cleaned_q = clean_vietnamese_text(q)
        probs = tfidf_lr.predict_proba([cleaned_q])[0]
        best_idx = int(np.argmax(probs))
        best_label = tfidf_lr.classes_[best_idx]
        confidence = round(float(probs[best_idx]) * 100, 1)
        predictions_preview.append({
            "input_text": q,
            "predicted_criterion": best_label,
            "confidence": f"{confidence}%",
        })

    output_payload = {
        "total_samples": len(df),
        "test_samples": len(X_test),
        "model_comparison": results,
        "sample_predictions": predictions_preview,
    }
    Path("nlp_results.json").write_text(json.dumps(output_payload, ensure_ascii=False, indent=2), encoding="utf-8")
    print("\nĐã xuất file nlp_results.json thành công.")


if __name__ == "__main__":
    main()