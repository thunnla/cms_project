### Các hooks
## Xương sống dùng hàng ngày:
1. useState: Hiển thị cái gì đó lên màn hình
2. useEffect: Làm việc với bên ngoài (API, timer)

## Nhóm kí ức (tối ưu khi app nặng):
3. useMemo/useCallback: Để app chạy mượt mà k cần tính toán lại
4. useRef: Lưu lại thứ gì đó mà k muốn làm phiền giao diện.

## Nhóm nâng cao (giải quyết ca khó)
5. useReducer: Khi useState quá rối (nhiều logic)
6. useTransition/useDeferredValue: Khi app bị đơ do render quá nhiều thứ cùng 1 lúc.

### Redux:
- Hooks (useState, usereducer): là đồ dùng trong nhà (1 component, 1 cụm component). Tự quản lý, tự dọn đẹp
- Redux (zustand): là tổng kho
    - Khi truyền props quá mệt
    - Khi nhiều component cần xài chung
    - Kiểm soát xem ai lấy, lấy lúc nào (DevTools)


